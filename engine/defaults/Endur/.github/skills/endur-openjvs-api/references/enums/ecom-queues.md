# ECOM_QUEUES

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ECOM_QUEUES extends java.lang.Enum< ECOM_QUEUES >`

No class-level description documented.

## Constants

- `ECOM_ALL_QUEUES`
- `ECOM_CACHE_ENGINE_QUEUE`
- `ECOM_CLUSTER_QUEUE`
- `ECOM_CONTROL_QUEUE`
- `ECOM_DEFAULT_QUEUE`
- `ECOM_HIGH_PRIORITY_QUEUE`
- `ECOM_HP_QUEUE`
- `ECOM_SYNC_DRAIN_QUEUE`
- `ECOM_SYNC_QUEUE`
- `ECOM_TIMER_QUEUE`

## Constructors

None documented.

## Methods

### `values`

```java
public static ECOM_QUEUES [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ECOM_QUEUES c : ECOM_QUEUES.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ECOM_QUEUES valueOf(java.lang.String name)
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
public static ECOM_QUEUES fromInt(int id)
```

No description documented.

## Source examples

```java
for (ECOM_QUEUES c : ECOM_QUEUES.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ECOM_QUEUES.html`, `ECOM_QUEUES_1.html`
