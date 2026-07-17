import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const APPOINTMENTS_FILE = path.join(process.cwd(), 'data', 'appointments.json');

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, date, department, notes } = body;

    if (!name || !email || !phone || !date || !department) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    const newAppointment = {
      id: `apt-${Date.now()}`,
      name,
      email,
      phone,
      date,
      department,
      notes: notes || '',
      createdAt: new Date().toISOString()
    };

    let savedLocally = false;
    try {
      // Ensure the data directory exists
      const dirPath = path.dirname(APPOINTMENTS_FILE);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }

      let appointments = [];
      if (fs.existsSync(APPOINTMENTS_FILE)) {
        const fileData = fs.readFileSync(APPOINTMENTS_FILE, 'utf-8');
        appointments = JSON.parse(fileData || '[]');
      }

      appointments.push(newAppointment);
      fs.writeFileSync(APPOINTMENTS_FILE, JSON.stringify(appointments, null, 2));
      savedLocally = true;
    } catch (error) {
      console.warn('Unable to persist appointment to local file (expected on stateless/read-only hosting like Vercel):', error.message);
    }

    return NextResponse.json({
      success: true,
      message: 'Appointment request received successfully.',
      appointment: newAppointment,
      persisted: savedLocally
    }, { status: 201 });

  } catch (error) {
    console.error('API Error in appointment booking:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
