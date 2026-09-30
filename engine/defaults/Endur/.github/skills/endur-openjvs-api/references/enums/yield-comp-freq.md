# YIELD_COMP_FREQ

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum YIELD_COMP_FREQ extends java.lang.Enum< YIELD_COMP_FREQ >`

No class-level description documented.

## Constants

- `NUM_YCF`
- `YCF_ANNUAL`
- `YCF_ANNUAL_364_360`
- `YCF_DAILY_1_360`
- `YCF_MONTHLY`
- `YCF_MONTHLY_28_360`
- `YCF_NONE`
- `YCF_QUARTERLY`
- `YCF_QUARTERLY_91_360`
- `YCF_SEMI_ANNUAL`
- `YCF_SEMI_ANNUAL_182_360`
- `YCF_WEEKLY_7_360`

## Constructors

None documented.

## Methods

### `values`

```java
public static YIELD_COMP_FREQ [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (YIELD_COMP_FREQ c : YIELD_COMP_FREQ.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static YIELD_COMP_FREQ valueOf(java.lang.String name)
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
public static YIELD_COMP_FREQ fromInt(int id)
```

No description documented.

## Source examples

```java
for (YIELD_COMP_FREQ c : YIELD_COMP_FREQ.values()) System.out.println(c);
```

## Provenance

Embedded pages: `YIELD_COMP_FREQ.html`, `YIELD_COMP_FREQ_1.html`
