# DDATA_DATA_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum DDATA_DATA_TYPE extends java.lang.Enum< DDATA_DATA_TYPE >`

No class-level description documented.

## Constants

- `DDATA_DATA_TYPE_DATE`
- `DDATA_DATA_TYPE_DATETIME`
- `DDATA_DATA_TYPE_DOUBLE`
- `DDATA_DATA_TYPE_INT`
- `DDATA_DATA_TYPE_NUM_TYPES`
- `DDATA_DATA_TYPE_STRING`

## Constructors

None documented.

## Methods

### `values`

```java
public static DDATA_DATA_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DDATA_DATA_TYPE c : DDATA_DATA_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DDATA_DATA_TYPE valueOf(java.lang.String name)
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
public static DDATA_DATA_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (DDATA_DATA_TYPE c : DDATA_DATA_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DDATA_DATA_TYPE.html`, `DDATA_DATA_TYPE_1.html`
