import * as dotenv from 'dotenv';
dotenv.config();
import "./config/firebase"; 
import app from "./app";
import { startClubEventReminderScheduler } from "./services/clubEventReminder.scheduler";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  startClubEventReminderScheduler();
});

