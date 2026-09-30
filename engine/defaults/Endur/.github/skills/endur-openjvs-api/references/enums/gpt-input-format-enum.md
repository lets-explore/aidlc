# GPT_INPUT_FORMAT_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GPT_INPUT_FORMAT_ENUM extends java.lang.Enum< GPT_INPUT_FORMAT_ENUM >`

No class-level description documented.

## Constants

- `GPT_INP_FORMAT_100_MINUS_RATE`
- `GPT_INP_FORMAT_128TH`
- `GPT_INP_FORMAT_32ND`
- `GPT_INP_FORMAT_64TH`
- `GPT_INP_FORMAT_BPS`
- `GPT_INP_FORMAT_DECIMAL`
- `GPT_INP_FORMAT_INTEGER`
- `GPT_INP_FORMAT_JULIAN`
- `GPT_INP_FORMAT_PERCENT`
- `GPT_INP_FORMAT_TEN`
- `GPT_INP_FORMAT_THOUSAND`

## Constructors

None documented.

## Methods

### `values`

```java
public static GPT_INPUT_FORMAT_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GPT_INPUT_FORMAT_ENUM c : GPT_INPUT_FORMAT_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GPT_INPUT_FORMAT_ENUM valueOf(java.lang.String name)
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
public static GPT_INPUT_FORMAT_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (GPT_INPUT_FORMAT_ENUM c : GPT_INPUT_FORMAT_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GPT_INPUT_FORMAT_ENUM.html`, `GPT_INPUT_FORMAT_ENUM_1.html`
