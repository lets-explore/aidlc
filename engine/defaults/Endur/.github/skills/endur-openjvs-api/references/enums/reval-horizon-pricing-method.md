# REVAL_HORIZON_PRICING_METHOD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REVAL_HORIZON_PRICING_METHOD extends java.lang.Enum< REVAL_HORIZON_PRICING_METHOD >`

No class-level description documented.

## Constants

- `REVAL_HRZN_HIST_AND_RESET_CURR`
- `REVAL_HRZN_HIST_AND_RESET_CUSTOM`
- `REVAL_HRZN_HIST_AND_RESET_SCEN`
- `REVAL_HRZN_HIST_CURR_RESET_SCEN`

## Constructors

None documented.

## Methods

### `values`

```java
public static REVAL_HORIZON_PRICING_METHOD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REVAL_HORIZON_PRICING_METHOD c : REVAL_HORIZON_PRICING_METHOD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REVAL_HORIZON_PRICING_METHOD valueOf(java.lang.String name)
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
public static REVAL_HORIZON_PRICING_METHOD fromInt(int id)
```

No description documented.

## Source examples

```java
for (REVAL_HORIZON_PRICING_METHOD c : REVAL_HORIZON_PRICING_METHOD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REVAL_HORIZON_PRICING_METHOD.html`, `REVAL_HORIZON_PRICING_METHOD_1.html`
