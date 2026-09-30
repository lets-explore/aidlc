# SUB_MC_RESULT_ATTRIBUTE_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SUB_MC_RESULT_ATTRIBUTE_TYPES extends java.lang.Enum< SUB_MC_RESULT_ATTRIBUTE_TYPES >`

No class-level description documented.

## Constants

- `MC_RES_ATTR_ASSUME_LOGNORMAL_RISK_FACTORS`
- `MC_RES_ATTR_DECOMPOSITION_METHOD`
- `MC_RES_ATTR_DEGREES_OF_FREEDOM`
- `MC_RES_ATTR_INPUT_VOLATILITY_SCALE_FACTOR`
- `MC_RES_ATTR_NUMBER_OF_TRIALS`
- `MC_RES_ATTR_PCA_CORRELATION_CONFIDENCE_LEVEL`
- `MC_RES_ATTR_RANDOM_DISTRIBUTION_TYPE`
- `MC_RES_ATTR_RANDOM_NUMBER_SEED`
- `NUM_SUB_MC_RESULT_ATTRIBUTE_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static SUB_MC_RESULT_ATTRIBUTE_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SUB_MC_RESULT_ATTRIBUTE_TYPES c : SUB_MC_RESULT_ATTRIBUTE_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SUB_MC_RESULT_ATTRIBUTE_TYPES valueOf(java.lang.String name)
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
public static SUB_MC_RESULT_ATTRIBUTE_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (SUB_MC_RESULT_ATTRIBUTE_TYPES c : SUB_MC_RESULT_ATTRIBUTE_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SUB_MC_RESULT_ATTRIBUTE_TYPES.html`, `SUB_MC_RESULT_ATTRIBUTE_TYPES_1.html`
