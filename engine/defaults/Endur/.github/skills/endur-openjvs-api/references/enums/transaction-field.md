# TRANSACTION_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRANSACTION_FIELD extends java.lang.Enum< TRANSACTION_FIELD >`

No class-level description documented.

## Constants

- `NUM_TRAN_FIELDS`
- `TRAN_ALT_TRAN_STATUS`
- `TRAN_ASSET_TYPE`
- `TRAN_BASE_INS_TYPE`
- `TRAN_BOOK`
- `TRAN_BROKER_ID`
- `TRAN_BUY_SELL`
- `TRAN_CFLOW_TYPE`
- `TRAN_CURRENCY`
- `TRAN_DEAL_IDX_GROUP`
- `TRAN_DEAL_IDX_SUBGROUP`
- `TRAN_DEAL_TRACKING_NUM`
- `TRAN_EXT_TRADING_STRATEGY`
- `TRAN_EXTERNAL_BUNIT`
- `TRAN_EXTERNAL_CONTACT`
- `TRAN_EXTERNAL_LENTITY`
- `TRAN_EXTERNAL_PORTFOLIO`
- `TRAN_FX_YLD_BASIS1`
- `TRAN_FX_YLD_BASIS2`
- `TRAN_INPUT_DATE`
- `TRAN_INS_CLASS`
- `TRAN_INS_NUM`
- `TRAN_INS_SUB_TYPE`
- `TRAN_INS_TYPE`
- `TRAN_INT_TRADING_STRATEGY`
- `TRAN_INTERNAL_BUNIT`
- `TRAN_INTERNAL_CONTACT`
- `TRAN_INTERNAL_LENTITY`
- `TRAN_INTERNAL_PORTFOLIO`
- `TRAN_LAST_UPDATE`
- `TRAN_LOCK_TYPE`
- `TRAN_LOCK_USER_ID`
- `TRAN_MARKET_PX_INDEX_ID`
- `TRAN_MATURITY_DATE`
- `TRAN_MVALUE`
- `TRAN_OFFSET_TRAN_NUM`
- `TRAN_OFFSET_TRAN_TYPE`
- `TRAN_OTC_CLEARING_BROKER_ID`
- `TRAN_PASS_THRU_ID`
- `TRAN_PERPETUAL_POS_DATE`
- `TRAN_PERSONNEL_ID`
- `TRAN_POSITION`
- `TRAN_PRICE`
- `TRAN_PROCEEDS`
- `TRAN_RATE`
- `TRAN_REFERENCE`
- `TRAN_REGULATORY_REPORTING`
- `TRAN_SETTLE_DATE`
- `TRAN_START_DATE`
- `TRAN_TEMPLATE_TRAN_NUM`
- `TRAN_TOOLSET_ID`
- `TRAN_TRADE_DATE`
- `TRAN_TRADE_TIME`
- `TRAN_TRAN_GROUP`
- `TRAN_TRAN_NUM`
- `TRAN_TRAN_STATUS`
- `TRAN_TRAN_TYPE`
- `TRAN_UNIT`
- `TRAN_VERSION_NUMBER`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRANSACTION_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRANSACTION_FIELD c : TRANSACTION_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRANSACTION_FIELD valueOf(java.lang.String name)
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
public static TRANSACTION_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRANSACTION_FIELD c : TRANSACTION_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRANSACTION_FIELD.html`, `TRANSACTION_FIELD_1.html`
