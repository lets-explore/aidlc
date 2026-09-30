# TIME_UNIT

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum TIME_UNIT extends java.lang.Enum< TIME_UNIT >`

No class-level description documented.

## Constants

- `TIME_UNIT_DAYS`
- `TIME_UNIT_HOURS`
- `TIME_UNIT_MINUTES`
- `TIME_UNIT_MONTHS`
- `TIME_UNIT_SECONDS`
- `TIME_UNIT_WEEKS`

## Constructors

None documented.

## Methods

### `values`

```java
public static TIME_UNIT [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (TIME_UNIT c : TIME_UNIT.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static TIME_UNIT valueOf(java.lang.String name)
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
public static TIME_UNIT fromInt(int id)
```

No description documented.

## Source examples

```java
for (TIME_UNIT c : TIME_UNIT.values()) System.out.println(c);
```

## Provenance

Embedded pages: `TIME_UNIT.html`, `TIME_UNIT_1.html`
