# ENUM_OC_USER_DATA_PROCESS_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_OC_USER_DATA_PROCESS_TYPES extends java.lang.Enum< ENUM_OC_USER_DATA_PROCESS_TYPES >`

No class-level description documented.

## Constants

- `OC_NUM_USER_PROCESS_TYPES`
- `OC_USER_DATA_PROCESS_TYPE_DELETE`
- `OC_USER_DATA_PROCESS_TYPE_INSERT`
- `OC_USER_DATA_PROCESS_TYPE_NONE`
- `OC_USER_DATA_PROCESS_TYPE_UPDATE`
- `OC_USER_DATA_PROCESS_TYPE_UPDATE_OR_INSERT`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_OC_USER_DATA_PROCESS_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_OC_USER_DATA_PROCESS_TYPES c : ENUM_OC_USER_DATA_PROCESS_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_OC_USER_DATA_PROCESS_TYPES valueOf(java.lang.String name)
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
public static ENUM_OC_USER_DATA_PROCESS_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_OC_USER_DATA_PROCESS_TYPES c : ENUM_OC_USER_DATA_PROCESS_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_OC_USER_DATA_PROCESS_TYPES.html`, `ENUM_OC_USER_DATA_PROCESS_TYPES_1.html`
