import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const awb = request.nextUrl.searchParams.get('awb');
  if (!awb) {
    return NextResponse.json({ error: 'AWB number required' }, { status: 400 });
  }

  const token = process.env.DELHIVERY_TOKEN;
  if (!token) {
    return NextResponse.json({ error: 'API token missing' }, { status: 500 });
  }

  try {
    const url = `https://track.delhivery.com/api/v1/packages/json/?token=${token}&waybill=${awb}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      return NextResponse.json({ error: 'Tracking failed' }, { status: response.status });
    }
    
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Request failed' }, { status: 500 });
  }
}
