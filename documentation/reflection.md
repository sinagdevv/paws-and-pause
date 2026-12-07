# Reflection

## 1. What problem does your page solve, and for whom?
Paws & Pause is for students, friends, families, and cat lovers who want to reserve a one-hour session at a cat café. Without a booking page, they would have to call or message the café just to ask if there is space. With my page, they pick a date, a time slot, and the number of guests, and they right away see a confirmation summary so they know their details were entered correctly. It is only a demo, so nothing is sent to a real café.

## 2. Which design choice did you make for those users, and why?
I made the layout responsive. On desktop the page has two columns, with the welcome message, cat illustration, and house rules on the left and the form on the right. On a phone it becomes one column with 48px-tall inputs and a full-width button. I did this because many students will probably book from their phones, so the form has to stay readable and easy to tap. I also used warm pastel colors and a sleeping cat to make the page feel cozy, like a cat café.

## 3. What does your JavaScript validation rule check?
My main rule checks that a reservation has 1 to 4 guests. If the number is more than 4, the page shows "Our little café can accommodate up to 4 guests per reservation. Please reduce your group size." and keeps everything the user typed. It also rejects 0, negative numbers, and decimals. The script also checks that the date is not in the past, and that a time slot has not already started when the date is today.
