import { NextResponse } from 'next/server';
// import { PrismaClient } from '@prisma/client';
// const prisma = new PrismaClient();

// In a real application, you would import a mock or actual configured Prisma client
// and use genuine cloud storage for image processing. For the scope of this file, 
// we demonstrate the logic flow.

export async function POST(request: Request) {
    try {
        const formData = await request.formData();

        // 1. Extract standard form fields
        const photo = formData.get('photo') as File | null;
        const category = formData.get('category') as string;
        const description = formData.get('description') as string;
        const latStr = formData.get('lat') as string;
        const lngStr = formData.get('lng') as string;

        // Optional: Extract user ID from session/token middleware
        const userId = "mock-user-id";

        // 2. Validate essential inputs
        if (!photo || !latStr || !lngStr || !category) {
            return NextResponse.json(
                { error: 'Missing required fields: photo, location, or category.' },
                { status: 400 }
            );
        }

        const latitude = parseFloat(latStr);
        const longitude = parseFloat(lngStr);

        if (isNaN(latitude) || isNaN(longitude)) {
            return NextResponse.json(
                { error: 'Invalid location coordinates.' },
                { status: 400 }
            );
        }

        // 3. Process the Image Upload (Mock logic replacing AWS S3/Cloudinary)
        // const uploadResult = await uploadToCloudinary(photo);
        // const imageUrl = uploadResult.secure_url;
        const imageUrl = "https://mock-storage.com/image.jpg"; // Placeholder URL

        // 4. Save to Database using Prisma ORM
        // Example Prisma call:
        /*
        const newReport = await prisma.report.create({
          data: {
            description,
            category: category.toUpperCase().replace(' ', '_'), // e.g., 'GARBAGE_DUMP'
            imageUrl,
            latitude,
            longitude,
            status: 'REPORTED',
            user: { connect: { id: userId } } // associating with logged in user
          }
        });
    
        // 5. Gamification logic: Award Green Points to User
        await prisma.user.update({
          where: { id: userId },
          data: { greenPoints: { increment: 10 } } // Awarding 10 points for a valid report
        });
        */

        // Returning success response containing the mock data for now
        return NextResponse.json({
            success: true,
            message: 'Issue reported successfully and Green Points awarded.',
            data: {
                id: "mock-report-uuid",
                category,
                latitude,
                longitude,
                status: 'REPORTED',
                imageUrl
            }
        }, { status: 201 });

    } catch (error) {
        console.error("Error processing report submission:", error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function GET() {
    // Method to fetch all unresolved reports for the Heatmap component
    // const activeReports = await prisma.report.findMany({ where: { status: { not: 'RESOLVED' } } });
    return NextResponse.json({
        success: true,
        data: [] // Mock return
    });
}
