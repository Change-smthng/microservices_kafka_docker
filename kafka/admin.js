const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "kafka-service",
  brokers: ["localhost:29092"],
});

const admin = kafka.admin();

const run = async () => {
  await admin.connect();
  console.log("chal tou gaya ye");
  await admin.createTopics({
    topics: [
      { topic: "payment-successful" },
      { topic: "order-successful" },
      { topic: "email-successful" },
    ],
  });
};

run();