# TRAN_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRAN_TYPE_ENUM extends java.lang.Enum< TRAN_TYPE_ENUM >`

No class-level description documented.

## Constants

- `TRAN_TYPE_ARBITRAGE`
- `TRAN_TYPE_AUTHORIZATION`
- `TRAN_TYPE_AUTO_BALANCE`
- `TRAN_TYPE_BATCH`
- `TRAN_TYPE_BENCHMARK`
- `TRAN_TYPE_BUYOUT`
- `TRAN_TYPE_COLL_FINAL`
- `TRAN_TYPE_COLL_INITIAL`
- `TRAN_TYPE_COLL_SUBST_FINAL`
- `TRAN_TYPE_COLL_SUBST_INITIAL`
- `TRAN_TYPE_COLLATERAL`
- `TRAN_TYPE_CONTRACT_HEADER`
- `TRAN_TYPE_DEAL_LINKING`
- `TRAN_TYPE_DEAL_PACKAGE`
- `TRAN_TYPE_DELIVERY`
- `TRAN_TYPE_EFP`
- `TRAN_TYPE_FAS`
- `TRAN_TYPE_FORECAST`
- `TRAN_TYPE_FORMULA_TEMPLATE`
- `TRAN_TYPE_FUNDING`
- `TRAN_TYPE_HEDGING`
- `TRAN_TYPE_HEDGING_STRATEGY`
- `TRAN_TYPE_HOLDING`
- `TRAN_TYPE_INVESTING`
- `TRAN_TYPE_INVOICING`
- `TRAN_TYPE_MARGIN_FINAL`
- `TRAN_TYPE_MARGIN_INITIAL`
- `TRAN_TYPE_MARGINING`
- `TRAN_TYPE_MESSAGE`
- `TRAN_TYPE_MTI_PRICING_TEMPLATE`
- `TRAN_TYPE_PRICING_TEMPLATE`
- `TRAN_TYPE_RATE_ROLLOVER`
- `TRAN_TYPE_RECONCILIATION`
- `TRAN_TYPE_REPO_COLL`
- `TRAN_TYPE_REPO_COLL_DVP`
- `TRAN_TYPE_REPO_COLL_MARGIN`
- `TRAN_TYPE_REPO_COLL_SUBST`
- `TRAN_TYPE_REPO_COLL_SUBST_ACCRUED`
- `TRAN_TYPE_REPO_COLL_SUBST_DVP`
- `TRAN_TYPE_REPO_COLL_SUBST_FREE`
- `TRAN_TYPE_ROLL`
- `TRAN_TYPE_SECURITY_LENT`
- `TRAN_TYPE_SHADOW`
- `TRAN_TYPE_TARGET`
- `TRAN_TYPE_TRADING`
- `TRAN_TYPE_TRADING_STRATEGY`
- `TRAN_TYPE_TRAN`
- `TRAN_TYPE_TRANSFER`
- `TRAN_TYPE_VOLUME_LINKING`
- `TRAN_TYPE_WRITE_OFF`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRAN_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRAN_TYPE_ENUM c : TRAN_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRAN_TYPE_ENUM valueOf(java.lang.String name)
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
public static TRAN_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRAN_TYPE_ENUM c : TRAN_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRAN_TYPE_ENUM.html`, `TRAN_TYPE_ENUM_1.html`
