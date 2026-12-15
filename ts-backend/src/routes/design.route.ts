import { Router, Request, Response } from "express";
import { OrderService } from "../observer-pattern/order-service";
import { EmailObserver } from "../observer-pattern/email-observer";
import { InventoryObserver } from "../observer-pattern/inventory-observer";
import { AnalyticsObserver } from "../observer-pattern/analytics-observer";
import {
  CardPayment,
  Checkout,
  UpiPayment,
} from "../strategy-pattern/payment-strategy";
import {
  CaramelDecorator,
  MilkDecorator,
  SugarDecorator,
} from "../decorator-pattern/coffee-decorator";
import { BaseCoffee } from "../decorator-pattern/coffee-interface";
import {
  AlertLogger,
  ConsoleLogger,
  FileLogger,
} from "../chain-of-responsibilty-pattern/loggers";
import { ReportProxy } from "../proxy-pattern/report";
import {
  ConsoleLoggerForNull,
  LoggingService,
} from "../null-object-pattern/logger";
import { Order } from "../state-pattern/order";
import { Folder, File } from "../composite-pattern/file-system";
import {
  CheckoutService,
  PayPalAdapter,
  StripeAdapter,
} from "../adapter-pattern/checkout-service";
import { EmailBuilder } from "../builder-pattern/email-builder";
import { OrderFacade } from "../facade-pattern/services";
import { CsvRenderer, InventoryReport } from "../bridge-pattern/reports";
import { Forest } from "../flyweight-pattern/flyweight-pattern";

const router = Router();

router.get("/observer", (req: Request, res: Response) => {
  const orderService = new OrderService();
  const emailObs = new EmailObserver("email");
  orderService.attach(emailObs);
  const inventoryObs = new InventoryObserver("inventory");
  orderService.attach(inventoryObs);
  const analyticsObs = new AnalyticsObserver("analytics");
  orderService.attach(analyticsObs);

  orderService.update();
  orderService.detach(analyticsObs.getId());

  orderService.update();
  res.send("Check the Back end Logs !");
});

router.get("/strategy", (req: Request, res: Response) => {
  const cardStrategy = new CardPayment();
  const upiStrategy = new UpiPayment();
  const checkout = new Checkout(cardStrategy);
  checkout.placeOrder(100);
  checkout.setStrategy(upiStrategy);
  checkout.placeOrder(100);
  res.send("Check the Back end Logs !");
});

router.get("/decorator", (req: Request, res: Response) => {
  const order = new CaramelDecorator(
    new SugarDecorator(new MilkDecorator(new BaseCoffee())),
  );
  console.log(order.cost());
  console.log(order.description());
  res.send("Check the Back end Logs !");
});

router.get("/cor", (req: Request, res: Response) => {
  const consoleLogger = new ConsoleLogger();
  const fileLogger = new FileLogger();
  const alertLogger = new AlertLogger();

  consoleLogger.setNext(fileLogger).setNext(alertLogger);

  consoleLogger.log({ level: 1, text: "normal message" });
  consoleLogger.log({ level: 2, text: "medium message" });
  consoleLogger.log({ level: 3, text: "critical message" });
  res.send("Check the Back end Logs !");
});

router.get("/proxy", (req: Request, res: Response) => {
  const user1 = {
    name: "user 1",
    role: 1,
  };

  const user2 = {
    name: "user 2",
    role: 2,
  };
  const report1 = new ReportProxy(user1);
  const report2 = new ReportProxy(user2);

  console.log(report1.view());
  console.log(report2.view());
  res.send("Check the Back end Logs !");
});

router.get("/null-object", (req: Request, res: Response) => {
  new LoggingService(new ConsoleLoggerForNull()).placeOrder("A1"); // prints one line
  new LoggingService().placeOrder("A2"); // prints nothing, doesn't crash
  res.send("Check the Back end Logs !");
});

router.get("/state", (req: Request, res: Response) => {
  const order = new Order();
  order.pay();
  order.cancel();
  order.ship();

  const order2 = new Order();
  order2.cancel();

  const order3 = new Order();
  order3.pay();
  order3.ship();
  order3.cancel();

  res.send("Check the Back end Logs !");
});

router.get("/composite", (req: Request, res: Response) => {
  const root = new Folder("root");
  root.add(new File("readme.txt", 5));
  const utils = new Folder("utils");
  utils.add(new File("helper.ts", 8));
  const src = new Folder("src");
  src.add(new File("app.ts", 20));
  src.add(utils);
  root.add(src);
  root.add(new File("logo.png", 50));
  root.print("");
  res.send(" Check the back end Logs !");
});

router.get("/adapter", (req: Request, res: Response) => {
  const stripeAdapter = new StripeAdapter();
  const paypalAdapter = new PayPalAdapter();
  const checkoutService = new CheckoutService(stripeAdapter);
  checkoutService.checkout(499.99);
  checkoutService.setProcess(paypalAdapter);
  checkoutService.checkout(499.99);
  res.send(" Check the back end Logs !");
});

router.get("/builder", (req: Request, res: Response) => {
  const builder = new EmailBuilder();
  builder
    .addTo("dhee@gmail.com")
    .addTo("dhee12@gmail.com")
    .addCC("dhee3@gmail.com")
    .setSubject("Congratulations ! You got the Offer from Amazon")
    .setBody("View you Offer Data Here")
    .markAsHighPriority();

  const email = builder.build();
  res.send(email.getEmail());
});

router.get("/facade", (req: Request, res: Response) => {
  const orderFacade = new OrderFacade();
  const res1 = orderFacade.placeOrder('123', '123', 12, 1000);
  const res2 = orderFacade.placeOrder('123', '123', 4, 11000);
  const res3 = orderFacade.placeOrder('123', '123', 4, 1000);
  res.send({ res1, res2, res3 });

})

router.get("/bridge", (req: Request, res: Response) => {
  const inventoryReport = new InventoryReport(new CsvRenderer());
  inventoryReport.generate();
  res.send("You can change the Report Type and Renderer Type to check the functionality");
})


router.get("/flyweight" , (req : Request , res : Response ) => {
  const forest = new Forest();
  forest.createForest();
  res.send("Check backend logs to see number of new Objects created");
})
export default router;
