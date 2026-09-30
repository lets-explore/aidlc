# GPT_PRIORITY_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GPT_PRIORITY_ENUM extends java.lang.Enum< GPT_PRIORITY_ENUM >`

No class-level description documented.

## Constants

- `GPT_PRIORITY_EIGHT`
- `GPT_PRIORITY_FIVE`
- `GPT_PRIORITY_FOUR`
- `GPT_PRIORITY_ONE`
- `GPT_PRIORITY_SEVEN`
- `GPT_PRIORITY_SIX`
- `GPT_PRIORITY_THREE`
- `GPT_PRIORITY_TWO`

## Constructors

None documented.

## Methods

### `values`

```java
public static GPT_PRIORITY_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GPT_PRIORITY_ENUM c : GPT_PRIORITY_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GPT_PRIORITY_ENUM valueOf(java.lang.String name)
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
public static GPT_PRIORITY_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (GPT_PRIORITY_ENUM c : GPT_PRIORITY_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GPT_PRIORITY_ENUM.html`, `GPT_PRIORITY_ENUM_1.html`
