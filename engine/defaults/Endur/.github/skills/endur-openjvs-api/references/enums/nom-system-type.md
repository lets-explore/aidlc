# NOM_SYSTEM_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOM_SYSTEM_TYPE extends java.lang.Enum< NOM_SYSTEM_TYPE >`

No class-level description documented.

## Constants

- `NOM_SYSTEM_TRAN_ANY_VALID_TRAN`
- `NOM_SYSTEM_TRAN_BACKTOBACK`
- `NOM_SYSTEM_TRAN_BLEND`
- `NOM_SYSTEM_TRAN_BOOKOUT`
- `NOM_SYSTEM_TRAN_CASHOUT`
- `NOM_SYSTEM_TRAN_CIRCLE_BOOKOUT`
- `NOM_SYSTEM_TRAN_CUSTODY_XFER`
- `NOM_SYSTEM_TRAN_GAIN_LOSS`
- `NOM_SYSTEM_TRAN_IC_BACKTOBACK`
- `NOM_SYSTEM_TRAN_INTERNAL`
- `NOM_SYSTEM_TRAN_ONE_SIDED_COMM_STOR_SELL`
- `NOM_SYSTEM_TRAN_PLACEHOLDER`
- `NOM_SYSTEM_TRAN_ZERO_COST_GATHERING`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOM_SYSTEM_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOM_SYSTEM_TYPE c : NOM_SYSTEM_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOM_SYSTEM_TYPE valueOf(java.lang.String name)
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
public static NOM_SYSTEM_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOM_SYSTEM_TYPE c : NOM_SYSTEM_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOM_SYSTEM_TYPE.html`, `NOM_SYSTEM_TYPE_1.html`
