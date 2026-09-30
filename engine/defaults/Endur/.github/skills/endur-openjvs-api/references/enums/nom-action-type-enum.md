# NOM_ACTION_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum NOM_ACTION_TYPE_ENUM extends java.lang.Enum< NOM_ACTION_TYPE_ENUM >`

No class-level description documented.

## Constants

- `NOM_ACTION_BACK_TO_BACK`
- `NOM_ACTION_BLEND_IN`
- `NOM_ACTION_BLEND_OUT`
- `NOM_ACTION_BOOKOUT`
- `NOM_ACTION_CIRCLE_BOOKOUT`
- `NOM_ACTION_CONTAINERIZED_INVENTORY_TRANSFER`
- `NOM_ACTION_CPS`
- `NOM_ACTION_CUSTODY_TRANSFER`
- `NOM_ACTION_CUSTOM`
- `NOM_ACTION_DISCHARGE_TO_INVENTORY`
- `NOM_ACTION_DISCHARGE_TO_SALE`
- `NOM_ACTION_INVENTORY_TRANSFER`
- `NOM_ACTION_LOAD_FROM_INVENTORY`
- `NOM_ACTION_LOAD_FROM_PURCHASE`
- `NOM_ACTION_MULTINOM`
- `NOM_ACTION_NONE`
- `NOM_ACTION_ONE_SIDED_COMM_STOR_SELL`
- `NOM_ACTION_PHYS_GAIN_LOSS_NOM`
- `NOM_ACTION_PLANT_FROM_INVENTORY`
- `NOM_ACTION_PLANT_FROM_PURCHASE`
- `NOM_ACTION_PLANT_FROM_TRANSPORT`
- `NOM_ACTION_PURCHASE_TO_INVENTORY`
- `NOM_ACTION_SALE_FROM_INVENTORY`
- `NOM_ACTION_TRANSPORT_FROM_WAREHOUSE`
- `NOM_ACTION_TRANSPORT_TO_WAREHOUSE`
- `NOM_ACTION_TRANSPORT_TRANSFER`
- `NOM_ACTION_TWO_STEP_NOMS`

## Constructors

None documented.

## Methods

### `values`

```java
public static NOM_ACTION_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (NOM_ACTION_TYPE_ENUM c : NOM_ACTION_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static NOM_ACTION_TYPE_ENUM valueOf(java.lang.String name)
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
public static NOM_ACTION_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (NOM_ACTION_TYPE_ENUM c : NOM_ACTION_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `NOM_ACTION_TYPE_ENUM.html`, `NOM_ACTION_TYPE_ENUM_1.html`
