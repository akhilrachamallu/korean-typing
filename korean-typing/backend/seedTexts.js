require('dotenv').config();
const mongoose = require('mongoose');
const Text = require('./models/Text');

const texts = [
  { content: "안녕하세요", difficulty: "easy" },
  { content: "감사합니다", difficulty: "easy" },
  { content: "오늘 날씨가 참 좋네요", difficulty: "medium" },
  { content: "저는 한국어를 배우고 있습니다", difficulty: "medium" },
  { content: "프로그래밍 연습은 재미있습니다", difficulty: "hard" },
  { content: "매일 조금씩 연습하면 실력이 늘어요", difficulty: "hard" }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB');
    await Text.deleteMany({});
    await Text.insertMany(texts);
    console.log('Inserted texts');
    mongoose.disconnect();
  } catch (err) {
    console.error(err);
  }
}

seed();
