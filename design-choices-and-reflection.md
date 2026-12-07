# SWAG Checkout: Planning, Design Choices, and Reflection

## Step 1: Idea

1. **Who will use your page?** Customers of SWAG, a clothing shop, who want to order clothes online without lining up in the store.
2. **What specific task will they complete?** Checking out an order: choose a shirt, pick a size and quantity, and place the order.
3. **What information does the form collect?** Full name (text), email (email), shirt (dropdown), size (radio buttons), and quantity (number).
4. **What should the user see after submitting?** A receipt and confirmation showing the order number, date, name, shirt, size, quantity, price each, total, and the email the receipt goes to.

## Step 2: Two design choices

1. **The receipt sits next to the form, not below it.** On desktop the customer sees the order form on the left and the receipt on the right, so the result of pressing "Place order" appears right where they are looking. On mobile the receipt stacks under the form.
2. **Sizes are large tap-friendly buttons instead of a dropdown.** Customers usually know their size at a glance, and big buttons are quick to tap on a phone. Prices are shown inside the shirt dropdown so customers know the cost before they check out.

(Wireframe: `wireframe.svg`. Redraw it on paper if your instructor requires a hand-drawn sketch.)

## Reflections

1. **What problem does your page solve, and for whom?** It lets SWAG customers order clothes online and get an instant receipt, so they do not have to visit the shop or wait for someone to confirm their order by hand.
2. **Which design choice did you make for those users, and why?** I made the size picker a row of large buttons and showed prices in the shirt dropdown. Shoppers on phones can pick a size with one tap and see the cost up front. The receipt is styled like a real store receipt so the confirmation feels familiar and official.
3. **What does your JavaScript validation rule check?** It checks that the quantity is a whole number from 1 to 5. If the number is higher than 5, the page shows a message telling the customer to lower it, and everything they typed stays in the form. If it passes, the error clears and the receipt shows their name, shirt, size, quantity, and total.
