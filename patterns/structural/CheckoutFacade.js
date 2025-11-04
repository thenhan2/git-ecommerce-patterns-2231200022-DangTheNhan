import { InventoryService } from '../../services/InventoryService.js';
import { PaymentService } from '../../services/PaymentService.js';
import { ShippingService } from '../../services/ShippingService.js';

class CheckoutFacade {
    constructor() {
        this.inventoryService = new InventoryService();
        this.paymentService = new PaymentService();
        this.shippingService = new ShippingService();
    }

    placeOrder(orderDetails) {
        // TODO: Implement the Facade method.
        // This method should orchestrate the calls to the subsystem services
        // in the correct order to simplify the checkout process.
        // 1. Check if all products are in stock using `inventoryService.checkStock()`.
        // 2. If they are, process the payment using `paymentService.processPayment()`.
        // 3. If payment is successful, arrange shipping using `shippingService.arrangeShipping()`.
        // 4. Log the result of each step. If a step fails, log it and stop.
        console.log('[Facade] Starting order placement...');
        let success = false;

        const { productIds, userId, amount, shippingInfo } = orderDetails;

        if (this.inventoryService.checkStock(productIds)) {
            console.log('[Facade] Stock check successful.');

            if (this.paymentService.processPayment(userId, amount)) {
                console.log('[Facade] Payment successful.');
                const shippingResult = this.shippingService.arrangeShipping(userId, shippingInfo);

                if (shippingResult && shippingResult.trackingId) {
                    console.log(`[Facade] Order placed successfully! Tracking ID: ${shippingResult.trackingId}`);
                    success = true;
                } else {
                    console.error('[Facade] Shipping arrangement failed.');
                }
            } else {
                console.error('[Facade] Payment failed.');
            }
        } else {
            console.error('[Facade] Items out of stock.');
        }

        if (!success) {
            console.log('[Facade] Order placement failed.');
        }

        return success;
    }
}

export { CheckoutFacade };
