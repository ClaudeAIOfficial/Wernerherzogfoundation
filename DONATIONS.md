# How to fill in the donation page

Everything on the Donate page (`/werner-herzog-stiftung-spenden/`) is set in **one file**:

```
src/content/pages/werner-herzog-stiftung-spenden.md
```

The settings are at the top of the file, between the two `---` lines. Below them is
the page text, which you can edit like a normal text.

## Editing on GitHub (no tools needed)

1. Open the repository on GitHub and go to
   `src/content/pages/werner-herzog-stiftung-spenden.md`.
2. Click the pencil icon (**Edit this file**).
3. Change the values as described below. Only change the text **between the quotes**
   `""` and keep the spaces at the start of each line exactly as they are.
4. Click **Commit changes**. If the site is set up to publish automatically, the
   change is live a few minutes later.

If a value is wrong, for example a crypto address with a typo, the site does not
publish and GitHub shows an error naming the line. Nothing broken goes live.

## Credit card

Card payments run through a payment provider, never through this website. The
Foundation needs an account with one of them, for example:

- **Stripe**: create a *Payment Link* for donations (Dashboard → Payment Links).
- **PayPal**: create a *Donate button* and copy its link.
- **betterplace.org**: a German platform for non-profits that also issues donation receipts.

Paste the link (it starts with `https://`) here:

```yaml
  cardUrl: "https://donate.stripe.com/..."
```

Optional: change the button text with `cardLabel: Donate by credit card`.

## Bank transfer

```yaml
  accountHolder: Werner Herzog Stiftung
  iban: "DE.. .... .... .... .... .."
  bic: "........"
  bank: "Name of the bank"
  reference: Donation Werner Herzog Foundation
```

The bank box appears once `iban` is filled in.

## Cash

One or two sentences on where cash donations are accepted, for example:

```yaml
  cash: "Cash donations are welcome at the donation box during the Foundation's events at the Filmmuseum München."
```

## Crypto

Each wallet is one entry with three lines. Paste the address between the quotes:

```yaml
  crypto:
    - currency: BTC
      network: Bitcoin
      address: "bc1q..."
    - currency: ETH
      network: Ethereum
      address: "0x..."
    - currency: USDC
      network: Ethereum
      address: "0x..."
    - currency: SOL
      network: Solana
      address: "..."
```

- **network** must be one of: `Bitcoin`, `Ethereum`, `Polygon`, `Base`, `Arbitrum`,
  `BNB Smart Chain`, `Solana`.
- To add another coin, copy a whole entry (all three lines) and change it. To remove
  a coin, delete its three lines.
- ETH and USDC on Ethereum can use the same address.
- The QR code is created automatically from the address. The address itself is only
  shown when a visitor clicks **Show address**, which keeps it out of the page's
  source code.
- **Only use addresses from wallets the Foundation controls.** Copy them directly from
  the wallet app, never from an e-mail or a chat, and check the first and last
  characters after pasting. Crypto payments cannot be reversed.

## Placeholders

While details are missing, each option shows a "will be added soon" placeholder. To
hide options that are not ready yet instead, set:

```yaml
  showPlaceholders: false
```

## Before going live

- Have the Foundation approve the page text.
- Check with the Foundation's tax advisor how donation receipts are issued,
  especially for crypto donations.
- Keep the GitHub repository private once real payment details are in it.
