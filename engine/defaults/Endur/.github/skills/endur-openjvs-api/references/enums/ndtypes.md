# NDTYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NDTYPES extends java.lang.Enum< NDTYPES >`

No class-level description documented.

## Constants

- `NOTES_LIST`
- `NOTES_NUMBER`
- `NOTES_RICH_TEXT`
- `NOTES_TEXT`
- `NOTES_TIME`

## Constructors

None documented.

## Methods

### `values`

```java
public static NDTYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NDTYPES c : NDTYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NDTYPES valueOf(java.lang.String name)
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
public static NDTYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (NDTYPES c : NDTYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NDTYPES.html`, `NDTYPES_1.html`
