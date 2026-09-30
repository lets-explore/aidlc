# MCVAR_INPUT_SOURCE_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum MCVAR_INPUT_SOURCE_TYPES extends java.lang.Enum< MCVAR_INPUT_SOURCE_TYPES >`

No class-level description documented.

## Constants

- `MCVAR_INPUT_SOURCE_FILE`
- `MCVAR_INPUT_SOURCE_QUASI_RANDOM`
- `MCVAR_INPUT_SOURCE_RANDOM`
- `MCVAR_INPUT_SOURCE_SAVED_DATASET`
- `NUM_MCVAR_INPUT_SOURCE_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static MCVAR_INPUT_SOURCE_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (MCVAR_INPUT_SOURCE_TYPES c : MCVAR_INPUT_SOURCE_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static MCVAR_INPUT_SOURCE_TYPES valueOf(java.lang.String name)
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
public static MCVAR_INPUT_SOURCE_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (MCVAR_INPUT_SOURCE_TYPES c : MCVAR_INPUT_SOURCE_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `MCVAR_INPUT_SOURCE_TYPES.html`, `MCVAR_INPUT_SOURCE_TYPES_1.html`
