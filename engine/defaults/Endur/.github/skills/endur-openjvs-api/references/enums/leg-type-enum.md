# LEG_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum LEG_TYPE_ENUM extends java.lang.Enum< LEG_TYPE_ENUM >`

No class-level description documented.

## Constants

- `LEG_TYPE_BARRIER`
- `LEG_TYPE_BASKET_CONSTITUENT`
- `LEG_TYPE_BASKET_VARIANCE`
- `LEG_TYPE_BULLET`
- `LEG_TYPE_CANCELLABLE_OPTION`
- `LEG_TYPE_COMPOSITE`
- `LEG_TYPE_CONDITIONAL_VARIANCE`
- `LEG_TYPE_CONTINGENT_BASKET`
- `LEG_TYPE_CONVERTIBLE`
- `LEG_TYPE_CORRELATION`
- `LEG_TYPE_COVARIANCE`
- `LEG_TYPE_DISPERSION`
- `LEG_TYPE_FIN_COMMODITY`
- `LEG_TYPE_FX_CONVERSION`
- `LEG_TYPE_HYBRID`
- `LEG_TYPE_HYBRID_CANCEL`
- `LEG_TYPE_HYBRID_OPTION`
- `LEG_TYPE_INDEX_LINKED`
- `LEG_TYPE_INDEXATION`
- `LEG_TYPE_INTEREST_ONLY`
- `LEG_TYPE_LC_AGREEMENT_ACCRUAL`
- `LEG_TYPE_LOGICAL`
- `LEG_TYPE_MARGIN_EXTERNAL`
- `LEG_TYPE_OPTION`
- `LEG_TYPE_PERFORMANCE`
- `LEG_TYPE_PREPAYABLE`
- `LEG_TYPE_PRINCIPAL_N_INTEREST`
- `LEG_TYPE_PRINCIPAL_ONLY`
- `LEG_TYPE_PX_INDEXED`
- `LEG_TYPE_PX_INDEXED_PERIOD`
- `LEG_TYPE_RANGE_ACCRUAL`
- `LEG_TYPE_RANGE_ACCRUAL_LINKED`
- `LEG_TYPE_RESET`
- `LEG_TYPE_RETURN`
- `LEG_TYPE_SPREAD`
- `LEG_TYPE_SPREAD_COMPONENT`
- `LEG_TYPE_SWAPTION`
- `LEG_TYPE_TOTAL_RETURN`

## Constructors

None documented.

## Methods

### `values`

```java
public static LEG_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (LEG_TYPE_ENUM c : LEG_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static LEG_TYPE_ENUM valueOf(java.lang.String name)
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
public static LEG_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (LEG_TYPE_ENUM c : LEG_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `LEG_TYPE_ENUM.html`, `LEG_TYPE_ENUM_1.html`
