# STLDOC_STP_STATUS

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum STLDOC_STP_STATUS extends java.lang.Enum< STLDOC_STP_STATUS >`

No class-level description documented.

## Constants

- `STLDOC_STP_STATUS_CLOSED`
- `STLDOC_STP_STATUS_NONE`
- `STLDOC_STP_STATUS_NUM_TYPES`
- `STLDOC_STP_STATUS_PASSED`
- `STLDOC_STP_STATUS_PENDING`

## Constructors

None documented.

## Methods

### `values`

```java
public static STLDOC_STP_STATUS [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (STLDOC_STP_STATUS c : STLDOC_STP_STATUS.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static STLDOC_STP_STATUS valueOf(java.lang.String name)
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
public final int jvsValue()
```

No description documented.

### `fromInt`

```java
public static STLDOC_STP_STATUS fromInt(int id)
```

No description documented.

## Source examples

```java
for (STLDOC_STP_STATUS c : STLDOC_STP_STATUS.values()) System.out.println(c);
```

## Provenance

Embedded pages: `STLDOC_STP_STATUS.html`, `STLDOC_STP_STATUS_1.html`
