# TRIGGER_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TRIGGER_ACTION extends java.lang.Enum< TRIGGER_ACTION >`

No class-level description documented.

## Constants

- `TRIGGER_ACTION_TRIGGER`
- `TRIGGER_ACTION_UNTRIGGER`

## Constructors

None documented.

## Methods

### `values`

```java
public static TRIGGER_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TRIGGER_ACTION c : TRIGGER_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TRIGGER_ACTION valueOf(java.lang.String name)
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
public static TRIGGER_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (TRIGGER_ACTION c : TRIGGER_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TRIGGER_ACTION.html`, `TRIGGER_ACTION_1.html`
