# GPC_FILTER_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GPC_FILTER_TYPE extends java.lang.Enum< GPC_FILTER_TYPE >`

No class-level description documented.

## Constants

- `GPC_FILTER_NUM_TYPES`
- `GPC_FILTER_TYPE_DAYSTART`
- `GPC_FILTER_TYPE_END_DATE`
- `GPC_FILTER_TYPE_NONE`
- `GPC_FILTER_TYPE_NORMAL`
- `GPC_FILTER_TYPE_SQL`
- `GPC_FILTER_TYPE_START_DATE`
- `GPC_FILTER_TYPE_TZ`

## Constructors

None documented.

## Methods

### `values`

```java
public static GPC_FILTER_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GPC_FILTER_TYPE c : GPC_FILTER_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GPC_FILTER_TYPE valueOf(java.lang.String name)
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
public static GPC_FILTER_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (GPC_FILTER_TYPE c : GPC_FILTER_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GPC_FILTER_TYPE.html`, `GPC_FILTER_TYPE_1.html`
