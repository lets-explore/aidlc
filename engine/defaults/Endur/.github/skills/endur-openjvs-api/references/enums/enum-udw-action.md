# ENUM_UDW_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ENUM_UDW_ACTION extends java.lang.Enum< ENUM_UDW_ACTION >`

No class-level description documented.

## Constants

- `UDW_ACTION_NONE`
- `UDW_EDIT_ACTION`
- `UDW_INIT_ACTION`
- `UDW_NUM_ACTIONS`
- `UDW_SAVE_ACTION`

## Constructors

None documented.

## Methods

### `values`

```java
public static ENUM_UDW_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ENUM_UDW_ACTION c : ENUM_UDW_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ENUM_UDW_ACTION valueOf(java.lang.String name)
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
public static ENUM_UDW_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (ENUM_UDW_ACTION c : ENUM_UDW_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ENUM_UDW_ACTION.html`, `ENUM_UDW_ACTION_1.html`
