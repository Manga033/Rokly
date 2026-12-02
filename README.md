# Rokly

Rokly is a payment tracker for freelancers and one-person businesses that shows at a glance which invoices are paid, due soon or overdue. Users save each invoice with the client, amount, due date and a photo of the contract or receipt, mark it as paid, and follow their totals on a dashboard.

Built with React Native, Expo (SDK 58), TypeScript and Expo Router.

## Run the project

```
npm install
npx expo start
```

Then scan the QR code with the Expo Go app on your phone.

## Screenshots

Taken on an iPhone in Expo Go. The blue gear button belongs to Expo Go, not to Rokly.

| Invoices | Dashboard | Profile |
|---|---|---|
| ![Invoices tab](docs/invoices.jpg) | ![Dashboard tab](docs/dashboard.jpg) | ![Profile tab](docs/profile.jpg) |

| Invoice details | New invoice |
|---|---|
| ![Invoice details](docs/invoice-details.jpg) | ![New invoice modal](docs/new-invoice.jpg) |

| Light mode | Dark mode |
|---|---|
| ![Dashboard in light mode](docs/dashboard-light.jpg) | ![Dashboard in dark mode](docs/dashboard.jpg) |

## Features

- [x] List of invoices (mock data for now)
- [x] Status of each invoice: paid, unpaid or overdue, with days left or days late
- [x] Three tabs (Invoices, Dashboard, Profile), each with its own header
- [x] Dashboard with outstanding, overdue and paid totals per currency and a "Needs attention" list (mock data for now)
- [x] Badge on the Invoices tab with the number of overdue invoices
- [x] New invoice screen opened from "Add" as a modal (the form comes next)
- [x] Light and dark mode, following the phone's setting
- [x] Layout for phones and tablets
- [x] Invoices grouped by status (overdue, unpaid, paid), most urgent first
- [x] Filter invoices by status
- [x] Loading, error and empty states, pull down to refresh
- [x] Long press an invoice to delete it (only until the app restarts for now)
- [x] Invoice details screen (tap an invoice), with its own address such as `/invoice/4`
- [x] About screen and a "not found" screen for wrong links
- [ ] Add and edit invoices
- [ ] Mark an invoice as paid
- [ ] Photo of the contract or receipt
- [ ] Log in with Supabase
