# ARCHIVE_OP_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ARCHIVE_OP_TYPES extends java.lang.Enum< ARCHIVE_OP_TYPES >`

No class-level description documented.

## Constants

- `AOT_NUM_ARCHIVE_OP_TYPES`
- `AOT_PROD_TO_ARCHIVE`
- `AOT_PURGE_FROM_ARCHIVE`
- `AOT_PURGE_FROM_PROD`
- `AOT_RECOVER_FROM_ARCHIVE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ARCHIVE_OP_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ARCHIVE_OP_TYPES c : ARCHIVE_OP_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ARCHIVE_OP_TYPES valueOf(java.lang.String name)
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
public static ARCHIVE_OP_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ARCHIVE_OP_TYPES c : ARCHIVE_OP_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ARCHIVE_OP_TYPES.html`
