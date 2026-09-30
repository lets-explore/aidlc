# RATE_SCHEDULE_MODIFICATION_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum RATE_SCHEDULE_MODIFICATION_ENUM extends java.lang.Enum< RATE_SCHEDULE_MODIFICATION_ENUM >`

No class-level description documented.

## Constants

- `RATE_SCHEDULE_MANUALLY_CHANGED`
- `RATE_SCHEDULE_OVERRIDE`
- `RATE_SCHEDULE_UNCHANGED`

## Constructors

None documented.

## Methods

### `values`

```java
public static RATE_SCHEDULE_MODIFICATION_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (RATE_SCHEDULE_MODIFICATION_ENUM c : RATE_SCHEDULE_MODIFICATION_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static RATE_SCHEDULE_MODIFICATION_ENUM valueOf(java.lang.String name)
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
public static RATE_SCHEDULE_MODIFICATION_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (RATE_SCHEDULE_MODIFICATION_ENUM c : RATE_SCHEDULE_MODIFICATION_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `RATE_SCHEDULE_MODIFICATION_ENUM.html`, `RATE_SCHEDULE_MODIFICATION_ENUM_1.html`
