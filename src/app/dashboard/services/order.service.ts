import { Injectable } from '@angular/core';
import { ServiceOrder } from '../models/service-order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  getOrders(): ServiceOrder[] {
    return [
      {
        id: 927837,
        placa: 'TRHX-9972',
        modelo: 'Fiat Pulse',
        ano: 2025,
        status: 'Em andamento',
        descricao: 'Carro deixado para revisão',
        image: 'assets/cars/pulse.png'
      },
      {
        id: 3766767,
        placa: 'QHDC-7642',
        modelo: 'BYD Seal',
        ano: 2023,
        status: 'Concluído',
        descricao: 'Troca de óleo e filtro',
        image: 'assets/cars/byd.png'
      }
    ];
  }
}