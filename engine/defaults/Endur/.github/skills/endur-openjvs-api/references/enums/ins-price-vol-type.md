# INS_PRICE_VOL_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_PRICE_VOL_TYPE extends java.lang.Enum< INS_PRICE_VOL_TYPE >`

No class-level description documented.

## Constants

- `VOL_TYPE_CORRELATION`
- `VOL_TYPE_FINANCIAL`
- `VOL_TYPE_MAX`
- `VOL_TYPE_MAX_AVG`
- `VOL_TYPE_MIN`
- `VOL_TYPE_MIN_AVG`
- `VOL_TYPE_PHYSICAL`
- `VOL_TYPE_SPREAD`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_PRICE_VOL_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_PRICE_VOL_TYPE c : INS_PRICE_VOL_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_PRICE_VOL_TYPE valueOf(java.lang.String name)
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
public static INS_PRICE_VOL_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_PRICE_VOL_TYPE c : INS_PRICE_VOL_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_PRICE_VOL_TYPE.html`, `INS_PRICE_VOL_TYPE_1.html`
