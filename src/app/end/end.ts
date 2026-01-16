import { Component, signal, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { ButtonModule } from 'primeng/button'
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { TableModule, TablePageEvent } from 'primeng/table';
import { CardModule } from 'primeng/card';
import { FloatLabelModule } from 'primeng/floatlabel';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
// For dynamic progressbar demo
import { ToastModule } from 'primeng/toast';
import { SliderModule } from 'primeng/slider';
import { MultiSelectModule } from 'primeng/multiselect';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { BadgeModule } from 'primeng/badge';
import { OverlayBadgeModule } from 'primeng/overlaybadge';
import { FormsModule } from '@angular/forms';
import { TreeModule } from 'primeng/tree';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { DialogModule } from 'primeng/dialog';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { FloatLabel } from 'primeng/floatlabel';
import { StyleClassModule } from 'primeng/styleclass';

@Component({
  selector: 'app-end',
  imports: [
    StyleClassModule,
    InputTextModule,
    DialogModule,
    CheckboxModule,
    AutoCompleteModule,
    TreeModule,
    FormsModule,
    CommonModule,
    ButtonModule,
    AvatarModule,
    AvatarGroupModule,
    TableModule,
    CardModule,
    //FloatLabel,
    FloatLabelModule,
    SelectModule,
    TagModule,
    ProgressBarModule,
    ToastModule,
    SliderModule,
    MultiSelectModule,
    IconFieldModule,
    InputIconModule,
    BadgeModule,
    OverlayBadgeModule,
    //RouterOutlet
],
  templateUrl: './end.html',
  styleUrl: './end.css'
})
export class End implements OnInit{
[x: string]: any;
mostrarArbol: boolean = false;
botonverarbol: boolean = false;
rowStyle(_t31: any) {
throw new Error('Method not implemented.');
}
buscarRuta() {
  // lógica de búsqueda
  this.botonverarbol = true;
  this.mostrarArbol = true;
}
limpiarBusqueda() {
  this.mostrarArbol = false;
}
onNodeSelect($event: any) {

}
OpoUpImagen($event: any) {

}
  selectedNode: any = null;
rowClass(_t31: any) {
throw new Error('Method not implemented.');
}
products: any[] | undefined;
getSeverity(arg0: any) {
throw new Error('Method not implemented.');
}
isFirstPage(): unknown {
throw new Error('Method not implemented.');
}
isLastPage(): unknown {
throw new Error('Method not implemented.');
}
reset() {
throw new Error('Method not implemented.');
}
next() {
throw new Error('Method not implemented.');
}
prev() {
throw new Error('Method not implemented.');
}
pageChange($event: TablePageEvent) {
throw new Error('Method not implemented.');
}
first: number|null|undefined;
GrabarDatos() {
throw new Error('Method not implemented.');
}
detalles: any[] | undefined;
filtrosVisible: any;
CalcularPrecioProductos() {
throw new Error('Method not implemented.');
}
filtroTiempoRuta: any;
RutaM: any;
tipoMotivo: any;
value2: any;
files: any;
TablaResumenes: boolean = false;
ResumentotalVal: any;
informacionAD: boolean = false;
SubtotalFactura: any;
ILA27seleccionado: any;
ILA25seleccionado: any;
ILA271seleccionado: any;
ivvaFactura: any;
totalFacturaIva: any; 
NetoEntregaeSubtotal: any;
ILA27entregado : any; 
ILA25entregado : any; 
ILA271entregado: any; 
ivvaEntrega: any; 
totalEntregaNetoIva : any; 
ILA24seleccionado: any;
ILA26seleccionado : any;
ILA24entregado: any;
ILA26entregado: any;
DevolucionNeto : any;
ILA27devolucion : any;
ILA25devolucion : any;
ILA271devolucion: any;
ivvaDevolucion : any;
totalDevoNeto : any;
ILA24devolucion: any;
ILA26devolucion: any;
tablaprecios(){
  this.TablaResumenes = true;
}
showDialog(){
  this.informacionAD = true;
}
listaChoferes = [
  { id: 1, nombre: 'Juan Pérez' },
  { id: 2, nombre: 'Carlos Soto' }
];

listaAyudantes = [
  { id: 10, nombre: 'Antonio G' },
  { id: 11, nombre: 'Roberto N' }
];

ckeck: boolean = false;
ngOnInit(): void {
  this.files = [
      {
        label: 'C06703(EMP. NAC. DE ENERGIA ENEX S.A.)',
        icon: 'pi pi-home',
        expanded: true,
        children: [
          {
            label: 'SN3',
            icon: 'pi pi-folder',
            children: [
              { label: '83641967 '},
              { label: '83641967 '}
            ]
          },
          {
            label: 'SN4',
            icon: 'pi pi-folder',
            children: [
              { label: '83641967 '},
              { label: '83641967 '},
              { label: '83641967 '},
              { label: '83641967 '},
              { label: '83641967 '},
              { label: '83641967 '},
              { label: '83641967 '}
            ]
          }
        ]
      },
      {
        label: 'C00598(ADM. DE VENTAS AL DETALLE LTDA.)',
        icon: 'pi pi-home',
        expanded: true,
        children: [
          {
            label: 'SN3',
            icon: 'pi pi-folder',
            children: [
              { label: '83641967'}
            ]
          },
          {
            label: 'SN4',
            icon: 'pi pi-folder',
            children: [
              { label: '83641967'}
            ]
          }
        ]
      }
    ];
}

FiltroRuta() {
throw new Error('Method not implemented.');
}
opoupmotivo() {
throw new Error('Method not implemented.');
}
  protected readonly title = signal('disenew');
  value = [
    {
      code:'wqwqwqw',
      name:'wqqsqw',
      category:'qwqwwq',
      quantity:'wwqwqw'
    },

  ]
  
  customers = [
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
  {
    item: '100915622 C00598',
    descripcion: 'NUGGETS DE POLLO 15X400GR',
    precio: 17868,
    unidad: 'CJ',
    cantDesp: 2,
    cantCto: 0,
    entrega: 2,
    sobrante: 0,
    devolucion: 0
  },
];

motivos = [
  { label: 'Producto dañado', value: 1 },
  { label: 'Falta stock', value: 2 },
  { label: 'Error pedido', value: 3 }
];
}
