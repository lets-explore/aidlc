# VOLUME_DISTRIBUTION_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum VOLUME_DISTRIBUTION_TYPE extends java.lang.Enum< VOLUME_DISTRIBUTION_TYPE >`

No class-level description documented.

## Constants

- `VOLUME_DISTRIBUTION_BEGIN`
- `VOLUME_DISTRIBUTION_END`
- `VOLUME_DISTRIBUTION_EVEN`
- `VOLUME_DISTRIBUTION_FIRST_DAY`
- `VOLUME_DISTRIBUTION_FIRST_HOUR`
- `VOLUME_DISTRIBUTION_LAST_DAY`
- `VOLUME_DISTRIBUTION_LAST_HOUR`
- `VOLUME_DISTRIBUTION_NUM_TYPES`

## Constructors

None documented.

## Methods

### `values`

```java
public static VOLUME_DISTRIBUTION_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (VOLUME_DISTRIBUTION_TYPE c : VOLUME_DISTRIBUTION_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static VOLUME_DISTRIBUTION_TYPE valueOf(java.lang.String name)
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
public static VOLUME_DISTRIBUTION_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (VOLUME_DISTRIBUTION_TYPE c : VOLUME_DISTRIBUTION_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `VOLUME_DISTRIBUTION_TYPE.html`, `VOLUME_DISTRIBUTION_TYPE_1.html`
