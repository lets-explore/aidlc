# ASK_SELECT_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ASK_SELECT_TYPES extends java.lang.Enum< ASK_SELECT_TYPES >`

No class-level description documented.

## Constants

- `ASK_MULTI_SELECT`
- `ASK_SINGLE_SELECT`

## Constructors

None documented.

## Methods

### `values`

```java
public static ASK_SELECT_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ASK_SELECT_TYPES c : ASK_SELECT_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ASK_SELECT_TYPES valueOf(java.lang.String name)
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
public static ASK_SELECT_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ASK_SELECT_TYPES c : ASK_SELECT_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ASK_SELECT_TYPES.html`, `ASK_SELECT_TYPES_1.html`
