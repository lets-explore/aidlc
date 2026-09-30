# INPUT_DATA_WARN_LEVEL_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INPUT_DATA_WARN_LEVEL_ENUM extends java.lang.Enum< INPUT_DATA_WARN_LEVEL_ENUM >`

No class-level description documented.

## Constants

- `INPUT_DATA_WARN_LEVEL_CRITICAL`
- `INPUT_DATA_WARN_LEVEL_ERROR`
- `INPUT_DATA_WARN_LEVEL_INFORMATION`
- `INPUT_DATA_WARN_LEVEL_RETRYABLE_ERROR`
- `INPUT_DATA_WARN_LEVEL_UNKNOWN`
- `INPUT_DATA_WARN_LEVEL_WARNING`

## Constructors

None documented.

## Methods

### `values`

```java
public static INPUT_DATA_WARN_LEVEL_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INPUT_DATA_WARN_LEVEL_ENUM c : INPUT_DATA_WARN_LEVEL_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INPUT_DATA_WARN_LEVEL_ENUM valueOf(java.lang.String name)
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
public static INPUT_DATA_WARN_LEVEL_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (INPUT_DATA_WARN_LEVEL_ENUM c : INPUT_DATA_WARN_LEVEL_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INPUT_DATA_WARN_LEVEL_ENUM.html`, `INPUT_DATA_WARN_LEVEL_ENUM_1.html`
