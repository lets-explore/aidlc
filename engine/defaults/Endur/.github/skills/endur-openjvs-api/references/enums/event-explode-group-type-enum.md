# EVENT_EXPLODE_GROUP_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum EVENT_EXPLODE_GROUP_TYPE_ENUM extends java.lang.Enum< EVENT_EXPLODE_GROUP_TYPE_ENUM >`

No class-level description documented.

## Constants

- `EVENT_EXPLODE_GROUP_TYPE_BATCHED_BY_POSTING_DATE`
- `EVENT_EXPLODE_GROUP_TYPE_BATCHED_BY_PROCESSING_DATE`
- `EVENT_EXPLODE_GROUP_TYPE_BATCHED_BY_TRADE_DATE`
- `EVENT_EXPLODE_GROUP_TYPE_NON_BATCHED_BY_POSTING_DATE`
- `EVENT_EXPLODE_GROUP_TYPE_NON_BATCHED_BY_PROCESSING_DATE`
- `EVENT_EXPLODE_GROUP_TYPE_NON_BATCHED_BY_TRADE_DATE`
- `NUM_EVENT_EXPLODE_GROUP_TYPE`

## Constructors

None documented.

## Methods

### `values`

```java
public static EVENT_EXPLODE_GROUP_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (EVENT_EXPLODE_GROUP_TYPE_ENUM c : EVENT_EXPLODE_GROUP_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static EVENT_EXPLODE_GROUP_TYPE_ENUM valueOf(java.lang.String name)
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
public static EVENT_EXPLODE_GROUP_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (EVENT_EXPLODE_GROUP_TYPE_ENUM c : EVENT_EXPLODE_GROUP_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `EVENT_EXPLODE_GROUP_TYPE_ENUM.html`, `EVENT_EXPLODE_GROUP_TYPE_ENUM_1.html`
