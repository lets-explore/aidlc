# PIVOT_SETUP_ERRCODE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum PIVOT_SETUP_ERRCODE extends java.lang.Enum< PIVOT_SETUP_ERRCODE >`

No class-level description documented.

## Constants

- `PIVOT_ERR_BAD_INPUT_TABLE`
- `PIVOT_ERR_BAD_PIVOT_TABLE`
- `PIVOT_ERR_INIT_FAILED`
- `PIVOT_ERR_NONE`
- `PIVOT_ERR_TOO_MANY_PIVOT_DATA_COLS`
- `PIVOT_ERR_TOO_MANY_PIVOT_ROW_COLS`
- `PIVOT_OK`

## Constructors

None documented.

## Methods

### `values`

```java
public static PIVOT_SETUP_ERRCODE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (PIVOT_SETUP_ERRCODE c : PIVOT_SETUP_ERRCODE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static PIVOT_SETUP_ERRCODE valueOf(java.lang.String name)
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
public static PIVOT_SETUP_ERRCODE fromInt(int id)
```

No description documented.

## Source examples

```java
for (PIVOT_SETUP_ERRCODE c : PIVOT_SETUP_ERRCODE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `PIVOT_SETUP_ERRCODE.html`, `PIVOT_SETUP_ERRCODE_1.html`
