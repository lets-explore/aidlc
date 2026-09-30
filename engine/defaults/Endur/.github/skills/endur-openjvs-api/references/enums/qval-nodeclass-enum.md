# QVAL_NODECLASS_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum QVAL_NODECLASS_ENUM extends java.lang.Enum< QVAL_NODECLASS_ENUM >`

No class-level description documented.

## Constants

- `NUM_QVAL_NODECLASS`
- `QVAL_NODECLASS_ASSET_TYPE`
- `QVAL_NODECLASS_BOOK`
- `QVAL_NODECLASS_COMMOD_INDEX`
- `QVAL_NODECLASS_CURRENCY`
- `QVAL_NODECLASS_DEAL_LOCK_USER`
- `QVAL_NODECLASS_EXTERNAL_ENTITY`
- `QVAL_NODECLASS_EXTERNAL_UNIT`
- `QVAL_NODECLASS_FIX_FLT`
- `QVAL_NODECLASS_GROUP_ROOT`
- `QVAL_NODECLASS_INS_DATA`
- `QVAL_NODECLASS_INS_TYPE`
- `QVAL_NODECLASS_INSTRUMENT_NUMBER`
- `QVAL_NODECLASS_INSTRUMENT_REFERENCE`
- `QVAL_NODECLASS_INTERNAL_ENTITY`
- `QVAL_NODECLASS_INTERNAL_UNIT`
- `QVAL_NODECLASS_MATURE_DATE`
- `QVAL_NODECLASS_PORTFOLIO_ID`
- `QVAL_NODECLASS_PRICE_FORMAT`
- `QVAL_NODECLASS_PUT_CALL`
- `QVAL_NODECLASS_REFERENCE`
- `QVAL_NODECLASS_START_DATE`
- `QVAL_NODECLASS_STRIKE`
- `QVAL_NODECLASS_STRIKE_BARE`
- `QVAL_NODECLASS_TICKER`
- `QVAL_NODECLASS_TOOLSET_ID`
- `QVAL_NODECLASS_TRADE_DATE`
- `QVAL_NODECLASS_TRAN_STATUS`
- `QVAL_NODECLASS_TRAN_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static QVAL_NODECLASS_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (QVAL_NODECLASS_ENUM c : QVAL_NODECLASS_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static QVAL_NODECLASS_ENUM valueOf(java.lang.String name)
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
public static QVAL_NODECLASS_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (QVAL_NODECLASS_ENUM c : QVAL_NODECLASS_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `QVAL_NODECLASS_ENUM.html`, `QVAL_NODECLASS_ENUM_1.html`
