import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src/data/appointment.json");

export async function POST(req) {
    try {

        const newAppointment = await req.json();

        const fileData = await fs.readFile(filePath, "utf8");
        const appointments = JSON.parse(fileData);

        appointments.push(newAppointment);


        await fs.writeFile(filePath, JSON.stringify(appointments, null, 2), "utf8");

        return NextResponse.json({
            success: true,
            message: "Appointment Saved"
        });
    }
    catch (err) {
        console.log(err)
        return NextResponse.json(
            { success: false, error: err.message },
            { status: 500 }
        );
    }
}