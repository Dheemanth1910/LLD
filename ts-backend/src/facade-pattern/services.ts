class InventoryService {
    reserve(productId: string, qty: number): boolean {
        const ok = qty <= 5;                      // simulated stock limit
        console.log(ok ? `Reserved ${qty} x ${productId}` : `Out of stock: ${productId}`);
        return ok;
    }
    release(productId: string, qty: number): void {
        console.log(`Released ${qty} x ${productId}`);
    }
}

class PaymentService {
    charge(userId: string, amount: number): boolean {
        const ok = amount <= 10000;               // simulated decline over 10,000
        console.log(ok ? `Charged ${amount} to ${userId}` : `Payment declined for ${userId}`);
        return ok;
    }
}

class ShippingService {
    schedule(productId: string, userId: string): string {
        console.log(`Shipment scheduled: ${productId} -> ${userId}`);
        return "SHIP-001";
    }
}

class NotificationService {
    sendConfirmation(userId: string, trackingId: string): void {
        console.log(`Confirmation sent to ${userId} (${trackingId})`);
    }
}

type OrderResult =
    | { success: true; trackingId: string }
    | { success: false; reason: string };


export class OrderFacade {
    constructor(private inventoryService: InventoryService = new InventoryService(), private paymentService: PaymentService = new PaymentService, private shippingService: ShippingService = new ShippingService, private notificationService: NotificationService = new NotificationService) {
    }
    placeOrder(userId: string, productId: string, quantity: number, amount: number) : OrderResult{
        if (this.inventoryService.reserve(productId, quantity)) {
            if (this.paymentService.charge(userId, amount)) {
                const trackingId = this.shippingService.schedule(productId, userId);
                this.notificationService.sendConfirmation(userId, trackingId);
                return {
                    success : true ,
                    trackingId
                }
            }
            else {
                this.inventoryService.release(productId, quantity)
            }
        }
        return {
            success : false , 
            reason : 'Something went wrong'
        }
    }
}