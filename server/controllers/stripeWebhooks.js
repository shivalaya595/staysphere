import stripe from "stripe";
import Booking from "../models/Booking.js";

export const stripeWebhooks = async (request, response) => {
    const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)
    const sig = request.headers['stripe-signature']
    let event;

    try {
        event = stripeInstance.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
    } catch (err) {
        console.log("Webhook error:", err.message)
        return response.status(400).send(`Webhook Error: ${err.message}`)
    }

    if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        const { bookingId } = session.metadata;

        await Booking.findByIdAndUpdate(bookingId, {
            isPaid: true,
            paymentMethod: "Stripe",
            status: "confirmed"
        })
        console.log("Booking confirmed:", bookingId)
    } else {
        console.log("Unhandled event type:", event.type)
    }

    response.json({ received: true })
}

// import stripe from "stripe";
// import Booking from "../models/Booking.js";

// // api to handle stripe webhooks

// export const stripeWebhooks = async (request, response) => {
//     //Stripe Gateway Initialize
//     const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY)
//     const sig = request.headers['stripe-signature']
//     let event;
//     try {
//         console.log("4")
//         event = stripeInstance.webhooks.constructEvent(request.body, sig, process.env.STRIPE_WEBHOOK_SECRET)
//     } catch (err) {
//         response.status(400).send(`Webhook Errorr: ${err.message}`)
//     }
//     console.log("65")
//     // handle the event 
//     if (event.type === "checkout.session.completed") {
//         const paymentIntent = event.data.object;
//         const paymentIntentId = paymentIntent.id;

//         console.log("88")
//         // getting session metadata 
//         const session = await stripeInstance.checkout.sessions.list({
//             payment_intent: paymentIntentId,
//         })

//         console.log("78")
//         const { bookingId } = session.data[0].metadata

//         // mark payment as paid 
//         await Booking.findByIdAndUpdate(bookingId, { isPaid: true, paymentMethod: "Stripe", status: "confirmed" })
//     } else {
//         console.log("Unhandled event type :", event.type)
//     }
//     response.json({ recieved: true })
// }

// import stripe from "stripe";
// import Booking from "../models/Booking.js";

// export const stripeWebhooks = async (req, res) => {
//     console.log("Stripe webhook hit! Headers:", req.headers);
//     const stripeInstance = new stripe(process.env.STRIPE_SECRET_KEY);
//     const sig = req.headers['stripe-signature'];
//     let event;

//     try {
//         console.log("4")
//         event = stripeInstance.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
//         console.log("Webhook verified:", event.type);
//     } catch (err) {
//         console.log("Webhook signature verification failed:", err.message);
//         return res.status(400).send(`Webhook Error: ${err.message}`);
//     }

//     console.log("5")
//     if (event.type === "checkout.session.completed") {
//         const session = event.data.object;
//         const bookingId = session.metadata.bookingId;

//         console.log("6")
//         try {
//             console.log("7")
//             await Booking.findByIdAndUpdate(bookingId, { isPaid: true, paymentMethod: "Stripe" });
//             console.log("Booking marked as paid:", bookingId);
//         } catch (err) {
//             console.log("Error updating booking:", err);
//         }
//     } else {
//         console.log("Unhandled event type:", event.type);
//     }

//     res.json({ received: true });
// }
