# ASSET_SWAP_ACCRUED_TREATMENT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ASSET_SWAP_ACCRUED_TREATMENT extends java.lang.Enum< ASSET_SWAP_ACCRUED_TREATMENT >`

No class-level description documented.

## Constants

- `ASSET_SWAP_AT_DOUBLE_CASHFLOW_ADJUSTMENT`
- `ASSET_SWAP_AT_FULL_FIRST_COUPON`
- `ASSET_SWAP_AT_NUM_ACCRUED_TREATMENTS`
- `ASSET_SWAP_AT_PARTIAL_FIRST_COUPON`
- `ASSET_SWAP_AT_PREPAID_INTEREST_CASHFLOW`
- `ASSET_SWAP_AT_PREPAID_INTEREST_CASHFLOW_IN_NOTNL_XCHG`

## Constructors

None documented.

## Methods

### `values`

```java
public static ASSET_SWAP_ACCRUED_TREATMENT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ASSET_SWAP_ACCRUED_TREATMENT c : ASSET_SWAP_ACCRUED_TREATMENT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ASSET_SWAP_ACCRUED_TREATMENT valueOf(java.lang.String name)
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
public static ASSET_SWAP_ACCRUED_TREATMENT fromInt(int id)
```

No description documented.

## Source examples

```java
for (ASSET_SWAP_ACCRUED_TREATMENT c : ASSET_SWAP_ACCRUED_TREATMENT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ASSET_SWAP_ACCRUED_TREATMENT.html`, `ASSET_SWAP_ACCRUED_TREATMENT_1.html`
