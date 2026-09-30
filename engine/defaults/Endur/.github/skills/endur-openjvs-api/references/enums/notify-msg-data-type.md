# NOTIFY_MSG_DATA_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOTIFY_MSG_DATA_TYPE extends java.lang.Enum< NOTIFY_MSG_DATA_TYPE >`

No class-level description documented.

## Constants

- `MSG_DATA_DOUBLE`
- `MSG_DATA_INT`
- `MSG_DATA_PTR`
- `MSG_DATA_RVADV`
- `MSG_DATA_STRING`
- `MSG_DATA_SYSMSG`
- `MSG_DATA_TABLE`
- `NUM_MSG_DATA_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOTIFY_MSG_DATA_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOTIFY_MSG_DATA_TYPE c : NOTIFY_MSG_DATA_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOTIFY_MSG_DATA_TYPE valueOf(java.lang.String name)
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
public static NOTIFY_MSG_DATA_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOTIFY_MSG_DATA_TYPE c : NOTIFY_MSG_DATA_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOTIFY_MSG_DATA_TYPE.html`, `NOTIFY_MSG_DATA_TYPE_1.html`
