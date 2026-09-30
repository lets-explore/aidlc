# CNCM_FIELDS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum CNCM_FIELDS_ENUM extends java.lang.Enum< CNCM_FIELDS_ENUM >`

No class-level description documented.

## Constants

- `CNCMF_ACCOUNT_ID`
- `CNCMF_ACCOUNT_TYPE`
- `CNCMF_ACCT_SETTLE`
- `CNCMF_ACCT_SETTLE_NAME`
- `CNCMF_ASSET_TYPE`
- `CNCMF_BALANCE`
- `CNCMF_CURRENCY_ID`
- `CNCMF_EXT_BUNIT`
- `CNCMF_EXT_LEGAL`
- `CNCMF_EXT_PFOLIO`
- `CNCMF_EXT_SETTLE_ID`
- `CNCMF_FORWARD_BAL`
- `CNCMF_FORWARD_DATE`
- `CNCMF_INPUT_TABLE`
- `CNCMF_INS_NUM`
- `CNCMF_INT_BUNIT`
- `CNCMF_INT_LEGAL`
- `CNCMF_INT_PFOLIO`
- `CNCMF_INT_SETTLE_ID`
- `CNCMF_NOTICE_DATE`
- `CNCMF_NOTICE_DATE_BAL`
- `CNCMF_OPENING_BAL`
- `CNCMF_OPENING_DATE`
- `CNCMF_RATE_ID`
- `CNCMF_SETTLE_ACCOUNT`
- `CNCMF_STATUS`
- `CNCMF_TOTAL`
- `CNCMF_TRADER_ID`
- `CNCMF_TRAN_TYPE`
- `CNCMF_TRANSACTION_DATE`
- `CNCMF_UNIT`

## Constructors

None documented.

## Methods

### `values`

```java
public static CNCM_FIELDS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (CNCM_FIELDS_ENUM c : CNCM_FIELDS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static CNCM_FIELDS_ENUM valueOf(java.lang.String name)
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

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static CNCM_FIELDS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (CNCM_FIELDS_ENUM c : CNCM_FIELDS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `CNCM_FIELDS_ENUM.html`, `CNCM_FIELDS_ENUM_1.html`
