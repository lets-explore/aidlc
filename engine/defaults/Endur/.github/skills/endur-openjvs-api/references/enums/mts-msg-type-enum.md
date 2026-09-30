# MTS_MSG_TYPE_ENUM

**Package:** `com.olf.openjvs.enums.mts`  
**Kind:** enum  
**Declaration:** `public enum MTS_MSG_TYPE_ENUM extends java.lang.Enum< MTS_MSG_TYPE_ENUM >`

No class-level description documented.

## Constants

- `MTS_MSG_TYPE_ACK_NAK`
- `MTS_MSG_TYPE_BALANCE_STATEMENT`
- `MTS_MSG_TYPE_CALL_NOTICE_LOAN_DEP_CONF`
- `MTS_MSG_TYPE_CASH_ADVICE`
- `MTS_MSG_TYPE_CASH_FORECAST`
- `MTS_MSG_TYPE_COMMODITY_ADVICE`
- `MTS_MSG_TYPE_COMMODITY_BALANCE_STATEMENT`
- `MTS_MSG_TYPE_COMMODITY_OPTION_CONFIRM`
- `MTS_MSG_TYPE_COMMODITY_TRADE_CONFIRM`
- `MTS_MSG_TYPE_COMMODITY_TRANSACTION_STATEMENT`
- `MTS_MSG_TYPE_COMMODITY_TRANSFER_NOTICE`
- `MTS_MSG_TYPE_COMMON_MESSAGE`
- `MTS_MSG_TYPE_CORPORATE_ACTION_CONFIRMATION`
- `MTS_MSG_TYPE_CORPORATE_ACTION_NARRATIVE`
- `MTS_MSG_TYPE_CORPORATE_ACTION_NOTIFICATION`
- `MTS_MSG_TYPE_DETAIL_OF_CHARGES`
- `MTS_MSG_TYPE_FIN_SYS_MSGS`
- `MTS_MSG_TYPE_FIXED_LOAN_AND_DEPOSIT_CONF`
- `MTS_MSG_TYPE_FX_CONFIRMATION`
- `MTS_MSG_TYPE_FX_OPTION_CONF`
- `MTS_MSG_TYPE_HOLDINGS_STATEMENT`
- `MTS_MSG_TYPE_INTRADAY_BALANCE_STATEMENT`
- `MTS_MSG_TYPE_INTRADAY_TRANSACTION_STATEMENT`
- `MTS_MSG_TYPE_INVENTORY`
- `MTS_MSG_TYPE_LAST_ENUM`
- `MTS_MSG_TYPE_NONE`
- `MTS_MSG_TYPE_PAYMENTS_AND_TRANSFERS`
- `MTS_MSG_TYPE_SECURITY_CONFIRMATION`
- `MTS_MSG_TYPE_SECURITY_INSTRUCTIONS`
- `MTS_MSG_TYPE_SECURITY_TRANSACTION`
- `MTS_MSG_TYPE_SETT_STATUS_PROCESSING_ADVICE`
- `MTS_MSG_TYPE_TRANSACTION_STATEMENT`
- `MTS_MSG_TYPE_TRIPARTY_COLLATERAL_STATUS`
- `MTS_MSG_TYPE_TRIPTY_COLLATERAL_INSTRUCTION`

## Constructors

None documented.

## Methods

### `values`

```java
public static MTS_MSG_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MTS_MSG_TYPE_ENUM c : MTS_MSG_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MTS_MSG_TYPE_ENUM valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `jvsValue`

```java
public final int jvsValue()
```

Gets the integer representation of the enumeration

**Returns:** The integer value

### `fromInt`

```java
public static MTS_MSG_TYPE_ENUM fromInt(int id)
```

Gets the enumeration equivalent of the integer value

**Parameters**
- id - The integer value

**Returns:** The enumeration value

## Source examples

```java
for (MTS_MSG_TYPE_ENUM c : MTS_MSG_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MTS_MSG_TYPE_ENUM.html`, `MTS_MSG_TYPE_ENUM_1.html`
