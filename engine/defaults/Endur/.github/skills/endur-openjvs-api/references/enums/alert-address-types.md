# ALERT_ADDRESS_TYPES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ALERT_ADDRESS_TYPES extends java.lang.Enum< ALERT_ADDRESS_TYPES >`

No class-level description documented.

## Constants

- `ALERT_GROUP`
- `ALERT_PERSON`

## Constructors

None documented.

## Methods

### `values`

```java
public static ALERT_ADDRESS_TYPES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ALERT_ADDRESS_TYPES c : ALERT_ADDRESS_TYPES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ALERT_ADDRESS_TYPES valueOf(java.lang.String name)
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
public static ALERT_ADDRESS_TYPES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ALERT_ADDRESS_TYPES c : ALERT_ADDRESS_TYPES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ALERT_ADDRESS_TYPES.html`, `ALERT_ADDRESS_TYPES_1.html`
