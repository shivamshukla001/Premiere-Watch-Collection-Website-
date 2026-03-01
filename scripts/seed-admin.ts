// scripts/seed-admin.ts
// import { PrismaClient } from '@prisma/client'
import {prisma} from "@/lib/prisma";
import bcrypt from 'bcryptjs'

// const prisma = new PrismaClient()

async function seedAdmin() {
  try {
    console.log('🌱 Starting admin seed...')
    
    const adminEmail = 'admin@ecommerce.com'
    const adminPassword = 'admin123'  // Change for production!
    const hashedPassword = await bcrypt.hash(adminPassword, 12)

    // Create or update admin user (upsert = perfect for MySQL)
    const adminUser = await prisma.user.upsert({
      where: { 
        email: adminEmail 
      },
      update: {
        role: 'ADMIN'
      },
      create: {
        name: 'Super Admin',
        email: adminEmail,
        password: hashedPassword,
        role: 'ADMIN'  // ✅ Key field for your admin check
      }
    })

    console.log('✅ Admin created/updated successfully!')
    console.log('📧 Email:', adminEmail)
    console.log('🔑 Password:', adminPassword)
    console.log('🌐 Login:', 'http://localhost:3000/api/auth/signin')
    console.log('🚀 Go to:', 'http://localhost:3000/admin/orders')

  } catch (error) {
    console.error('❌ Seed failed:', error)
  } finally {
    await prisma.$disconnect()
  }
}

seedAdmin()
