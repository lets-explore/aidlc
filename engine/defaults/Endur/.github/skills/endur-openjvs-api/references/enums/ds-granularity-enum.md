# DS_GRANULARITY_ENUM

**Package:** `com.olf.openjvs.DataSeries.enums`  
**Kind:** enum  
**Declaration:** `public enum DS_GRANULARITY_ENUM extends java.lang.Enum< DS_GRANULARITY_ENUM >`

No class-level description documented.

## Constants

- `GRANULARITY_01_MINUTE`
- `GRANULARITY_05_MINUTE`
- `GRANULARITY_10_MINUTE`
- `GRANULARITY_15_MINUTE`
- `GRANULARITY_20_MINUTE`
- `GRANULARITY_30_MINUTE`
- `GRANULARITY_60_MINUTE`
- `GRANULARITY_DAILY`
- `GRANULARITY_MONTHLY`
- `GRANULARITY_RAW`

## Constructors

None documented.

## Methods

### `values`

```java
public static DS_GRANULARITY_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (DS_GRANULARITY_ENUM c : DS_GRANULARITY_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static DS_GRANULARITY_ENUM valueOf(java.lang.String name)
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
public static DS_GRANULARITY_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (DS_GRANULARITY_ENUM c : DS_GRANULARITY_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `DS_GRANULARITY_ENUM.html`, `DS_GRANULARITY_ENUM_1.html`
