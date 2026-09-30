# IMBALANCE_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum IMBALANCE_TYPE extends java.lang.Enum< IMBALANCE_TYPE >`

No class-level description documented.

## Constants

- `IGNORE_IMBALANCE`
- `NEGATIVE_IMBALANCE`
- `POSITIVE_IMBALANCE`
- `POSITIVE_NEGATIVE_IMBALANCE`

## Constructors

None documented.

## Methods

### `values`

```java
public static IMBALANCE_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (IMBALANCE_TYPE c : IMBALANCE_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static IMBALANCE_TYPE valueOf(java.lang.String name)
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
public static IMBALANCE_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (IMBALANCE_TYPE c : IMBALANCE_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `IMBALANCE_TYPE.html`, `IMBALANCE_TYPE_1.html`
