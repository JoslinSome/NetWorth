# Networth Database ER Diagram

Read-only net worth tracker schema. No transactions, no payment fields, no money movement.

## Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o{ PlaidItem : connects
    User ||--o{ Account : owns
    User ||--o{ NetWorthSnapshot : has

    PlaidItem ||--o{ Account : syncs
    PlaidItem ||--o{ PlaidSyncLog : logs

    Account ||--o{ BalanceSnapshot : tracks

    User {
        uuid id PK
        string email UK
        string name
        datetime createdAt
    }

    PlaidItem {
        uuid id PK
        uuid userId FK
        string plaidItemId UK
        string accessTokenEncrypted
        string institutionId
        string institutionName
        enum status
        datetime lastSyncedAt
    }

    Account {
        uuid id PK
        uuid userId FK
        uuid plaidItemId FK "nullable"
        string plaidAccountId UK "nullable"
        string name
        enum type "ASSET | LIABILITY"
        string subtype "checking, 401k, credit_card, mortgage"
        enum source "PLAID | MANUAL"
        decimal currentBalance
        string currency
        boolean isHidden
    }

    BalanceSnapshot {
        uuid id PK
        uuid accountId FK
        decimal balance
        date snapshotDate
    }

    NetWorthSnapshot {
        uuid id PK
        uuid userId FK
        decimal totalAssets
        decimal totalDebt
        decimal netWorth
        date snapshotDate
    }

    PlaidSyncLog {
        uuid id PK
        uuid plaidItemId FK
        enum status "SUCCESS | FAILED"
        string errorMessage
        datetime syncedAt
    }

    WaitlistEntry {
        uuid id PK
        string email UK
        datetime createdAt
    }
```

## Design principles

- **Read-only** — stores balances and account metadata only; no routing numbers or payment capabilities
- **Plaid + manual accounts** — single `Account` table with `source = PLAID | MANUAL`
- **Net worth math** — `netWorth = totalAssets - totalDebt`
- **Two snapshot layers** — per-account history (`BalanceSnapshot`) and daily rollup (`NetWorthSnapshot`)

## Plaid product scope

Use only read products: Balance, Accounts, Investments, Liabilities. Do not enable Transfer or Payment Initiation.

## Build order

1. `User`, `Account` (manual accounts first)
2. `PlaidItem`, link Plaid accounts
3. `BalanceSnapshot` + sync job
4. `NetWorthSnapshot` for dashboard chart
5. `WaitlistEntry` for landing page emails
