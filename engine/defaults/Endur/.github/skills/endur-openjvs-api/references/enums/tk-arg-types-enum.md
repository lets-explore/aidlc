# TK_ARG_TYPES_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TK_ARG_TYPES_ENUM extends java.lang.Enum< TK_ARG_TYPES_ENUM >`

No class-level description documented.

## Constants

- `TK_QUERY_NAME_PICKLIST`
- `TK_REF_TABLE`
- `TK_TEXT_EDIT_DOUBLE`
- `TK_TEXT_EDIT_INT`
- `TK_TEXT_EDIT_STR`
- `TK_USER_PICKLIST`

## Constructors

None documented.

## Methods

### `values`

```java
public static TK_ARG_TYPES_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TK_ARG_TYPES_ENUM c : TK_ARG_TYPES_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TK_ARG_TYPES_ENUM valueOf(java.lang.String name)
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
public static TK_ARG_TYPES_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (TK_ARG_TYPES_ENUM c : TK_ARG_TYPES_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TK_ARG_TYPES_ENUM.html`, `TK_ARG_TYPES_ENUM_1.html`
