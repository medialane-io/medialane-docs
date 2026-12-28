"use server"

import nodemailer from "nodemailer"

interface SendContactData {
    subject: string
    name: string
    email: string
    message: string
}

export async function sendContact(data: SendContactData) {
    const { subject, name, email, message } = data

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    })

    try {
        const mailOptions = {
            from: process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER,
            to: process.env.CONTACT_TO_EMAIL || "mediolano.dao@example.com", // Fallback
            replyTo: email,
            subject: `[CONTACT] ${subject} - from ${name}`,
            text: [
                `Subject: ${subject}`,
                `Name: ${name}`,
                `Email: ${email}`,
                `Time: ${new Date().toLocaleString()}`,
                "",
                message,
            ].join("\n"),
        }

        await transporter.sendMail(mailOptions)
        return { success: true }
    } catch (error) {
        console.error("Failed to send contact email:", error)
        return { success: false, error: "Failed to send message. Please try again later." }
    }
}
