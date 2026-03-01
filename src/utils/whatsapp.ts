export interface WhatsAppData {
    service: string;
    building: string;
    apartment: string;
    date: string;
    time: string;
}

export const generateWhatsAppLink = (data: WhatsAppData) => {
    const phoneNumber = "971501234567"; // Placeholder Dubai number, replace with actual

    const message = `Hello Cart Laundry! 👋 I'd like to book a pickup.
Service: ${data.service}
Building: ${data.building}
Apartment No: ${data.apartment}
Date: ${data.date}
Preferred Time: ${data.time}`;

    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};
