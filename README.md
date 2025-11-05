

-----

# EatnSplit - Bill Splitting App

A simple and elegant React application designed to help you and your friends easily split bills and keep track of who owes whom.



-----

## 🚀 Features

Based on the project's components and logic, this application allows users to:

  * **Add Friends:** Easily add new friends to your list using a simple form.
  * **Manage Friend List:** View all your friends in a persistent list.
  * **Track Balances:** Automatically keeps a running balance for each friend. The UI clearly shows if you owe them, they owe you, or if you're even.
  * **Select Friend to Split:** Choose a friend from the list to open the bill-splitting form.
  * **Split a Bill:** Enter the total bill value, your personal expense, and who paid the bill (you or your friend).
  * **Automatic Calculation:** The app automatically calculates the other person's expense based on your input.
  * **Update Balances:** Submitting the split-bill form updates the balance for the selected friend.
  * **Toggle Forms:** Smoothly show and hide the "Add Friend" form as needed.

## 🛠️ Tech Stack

This project was built using:

  * **React:** For building the core user interface.
  * **Vite:** As the build tool and development server.
  * **JavaScript (ES6+):** For all application logic.
  * **CSS:** For all custom styling, utilizing modern features like CSS variables, Grid, and Flexbox.

## 📂 Project Structure

The `src/components` directory organizes the main UI components:

  * `App.jsx`: The main application component that holds the core state, including the friends list and selected friend.
  * `FriendList.jsx`: Renders the list of `FriendTile` components.
  * `FriendTile.jsx`: A reusable component to display a single friend, their balance, and a "Select" button.
  * `FriendForm.jsx`: The form used to add a new friend to the list.
  * `BillSplitForm.jsx`: The form used to split a bill with a selected friend.
  * `Button.jsx`: A general-purpose, reusable button component.

## 🏁 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/YourUsername/EatnSplit.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd EatnSplit
    ```
3.  **Install dependencies:**
    ```sh
    npm install
    ```
4.  **Run the development server:**
    This command will start the Vite dev server.
    ```sh
    npm run dev
    ```

### Other Available Scripts

  * `npm run build`: Creates a production-ready build of the application.
  * `npm run lint`: Lints the code using ESLint.
  * `npm run preview`: Serves the production build locally for previewing.
