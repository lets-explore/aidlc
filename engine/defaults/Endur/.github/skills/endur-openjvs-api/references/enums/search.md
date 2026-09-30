# SEARCH

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SEARCH extends java.lang.Enum< SEARCH >`

No class-level description documented.

## Constants

- `SEARCH_ERROR`
- `SEARCH_NOT_FOUND`

## Constructors

None documented.

## Methods

### `values`

```java
public static SEARCH [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SEARCH c : SEARCH.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SEARCH valueOf(java.lang.String name)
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
public static SEARCH fromInt(int id)
```

No description documented.

## Source examples

```java
for (SEARCH c : SEARCH.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SEARCH.html`, `SEARCH_1.html`
