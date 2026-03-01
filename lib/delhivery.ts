// lib/delhivery.ts
import axios from 'axios';

interface ShipmentParams {
  order_id: string;
  customer_name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  payment_mode: 'Prepaid' | 'COD';
  cod_amount?: number;
  total_amount: number;
  products: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  weight?: number; // in kg
}

interface DelhiveryResponse {
  success: boolean;
  packages?: Array<{
    waybill: string;
    status: string;
  }>;
  waybill?: string;
  rmk?: string;
  error?: string;
}

export async function createDelhiveryShipment(params: ShipmentParams): Promise<DelhiveryResponse> {
  try {
    const apiKey = process.env.DELHIVERY_API_KEY;
    const apiUrl = process.env.DELHIVERY_API_URL || 'https://track.delhivery.com/api/cmu/create.json';

    if (!apiKey) {
      throw new Error('DELHIVERY_API_KEY is not configured');
    }

    // Calculate total weight from products (default 0.5kg per item)
    const totalWeight = params.weight || (params.products.reduce((sum, p) => sum + p.quantity, 0) * 0.5);

    const shipmentData = {
      shipments: [
        {
          name: params.customer_name,
          add: params.address,
          pin: params.pincode,
          city: params.city,
          state: params.state,
          country: 'India',
          phone: params.phone,
          email: params.email || '',
          order: params.order_id,
          payment_mode: params.payment_mode,
          return_pin: process.env.WAREHOUSE_PINCODE || '',
          return_city: process.env.WAREHOUSE_CITY || '',
          return_phone: process.env.WAREHOUSE_PHONE || '',
          return_add: process.env.WAREHOUSE_ADDRESS || '',
          return_state: process.env.WAREHOUSE_STATE || '',
          return_country: 'India',
          products_desc: params.products.map(p => p.name).join(', '),
          hsn_code: '',
          cod_amount: params.cod_amount || 0,
          order_date: new Date().toISOString(),
          total_amount: params.total_amount,
          seller_add: process.env.WAREHOUSE_ADDRESS || '',
          seller_name: process.env.WAREHOUSE_NAME || '',
          seller_inv: '',
          quantity: params.products.reduce((sum, p) => sum + p.quantity, 0),
          waybill: '',
          shipment_width: '',
          shipment_height: '',
          weight: totalWeight,
          seller_gst_tin: '',
          shipping_mode: 'Surface',
          address_type: 'home',
        },
      ],
      pickup_location: {
        name: process.env.WAREHOUSE_NAME || '',
        add: process.env.WAREHOUSE_ADDRESS || '',
        city: process.env.WAREHOUSE_CITY || '',
        pin_code: process.env.WAREHOUSE_PINCODE || '',
        country: 'India',
        phone: process.env.WAREHOUSE_PHONE || '',
      },
    };

    console.log('📦 Creating Delhivery shipment for order:', params.order_id);

    const response = await axios.post(
      apiUrl,
      `format=json&data=${JSON.stringify(shipmentData)}`,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${apiKey}`,
        },
      }
    );

    console.log('📦 Delhivery Response:', JSON.stringify(response.data, null, 2));

    if (response.data.success) {
      return {
        success: true,
        packages: response.data.packages,
        waybill: response.data.packages?.[0]?.waybill || response.data.waybill,
      };
    } else {
      return {
        success: false,
        error: response.data.rmk || 'Failed to create shipment',
        rmk: response.data.rmk,
      };
    }
  } catch (error: any) {
    console.error('❌ Delhivery API Error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.rmk || error.message || 'Failed to create shipment',
    };
  }
}

/**
 * Track shipment by waybill number
 */
export async function trackDelhiveryShipment(waybill: string) {
  try {
    const apiKey = process.env.DELHIVERY_API_KEY;
    const trackingUrl = process.env.DELHIVERY_TRACKING_URL || 'https://track.delhivery.com/api/v1/packages/json/';

    if (!apiKey) {
      throw new Error('DELHIVERY_API_KEY is not configured');
    }

    const response = await axios.get(
      `${trackingUrl}?waybill=${waybill}`,
      {
        headers: {
          'Authorization': `Token ${apiKey}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('❌ Tracking Error:', error.message);
    throw new Error('Failed to track shipment');
  }
}

/**
 * Check if pincode is serviceable
 */
export async function checkPincodeServiceability(pincode: string) {
  try {
    const apiKey = process.env.DELHIVERY_API_KEY;

    if (!apiKey) {
      throw new Error('DELHIVERY_API_KEY is not configured');
    }

    const response = await axios.get(
      `https://track.delhivery.com/c/api/pin-codes/json/?filter_codes=${pincode}`,
      {
        headers: {
          'Authorization': `Token ${apiKey}`,
        },
      }
    );

    return {
      serviceable: response.data.delivery_codes?.length > 0,
      data: response.data.delivery_codes?.[0],
    };
  } catch (error: any) {
    console.error('❌ Serviceability Check Error:', error.message);
    return {
      serviceable: false,
      data: null,
    };
  }
}