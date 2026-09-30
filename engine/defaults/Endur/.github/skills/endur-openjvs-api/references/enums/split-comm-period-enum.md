# SPLIT_COMM_PERIOD_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum SPLIT_COMM_PERIOD_ENUM extends java.lang.Enum< SPLIT_COMM_PERIOD_ENUM >`

No class-level description documented.

## Constants

- `SPLIT_COMM_ANNUAL`
- `SPLIT_COMM_MONTHLY`
- `SPLIT_COMM_QUARTERLY`
- `SPLIT_COMM_SEMI_ANNUAL`
- `SPLIT_COMM_WEEKLY`

## Constructors

None documented.

## Methods

### `values`

```java
public static SPLIT_COMM_PERIOD_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (SPLIT_COMM_PERIOD_ENUM c : SPLIT_COMM_PERIOD_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static SPLIT_COMM_PERIOD_ENUM valueOf(java.lang.String name)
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
public static SPLIT_COMM_PERIOD_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (SPLIT_COMM_PERIOD_ENUM c : SPLIT_COMM_PERIOD_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `SPLIT_COMM_PERIOD_ENUM.html`, `SPLIT_COMM_PERIOD_ENUM_1.html`
